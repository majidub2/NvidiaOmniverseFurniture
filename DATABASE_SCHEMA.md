# Database Schema for AI Visual Merchandiser

## Overview
When migrating to Google Cloud SQL (PostgreSQL), you'll need these tables to replace the in-memory storage.

---

## Table: `products`
Stores furniture item master data.

```sql
CREATE TABLE products (
    product_code VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    colour VARCHAR(100),
    category VARCHAR(50) NOT NULL,
    cost_price DECIMAL(10,2) NOT NULL,
    selling_price DECIMAL(10,2) NOT NULL,
    margin_percentage DECIMAL(5,2),
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    season VARCHAR(50),
    arrival_date DATE,
    is_new_arrival BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_stock ON products(stock_quantity);
```

**Sample Data:**
```sql
INSERT INTO products VALUES
('CHR001', 'Executive Office Chair', 'Black', 'Chairs', 45.00, 129.99, 65.40, 15, 'All-Season', '2024-08-15', FALSE),
('SFA001', 'Modern Sectional Sofa', 'Grey', 'Sofas', 65.00, 189.99, 65.79, 5, 'All-Season', '2024-07-20', FALSE);
```

---

## Table: `weekly_sales`
Tracks weekly performance metrics for each product.

```sql
CREATE TABLE weekly_sales (
    id SERIAL PRIMARY KEY,
    product_code VARCHAR(20) REFERENCES products(product_code) ON DELETE CASCADE,
    week_number INTEGER NOT NULL,
    week_start DATE NOT NULL,
    week_end DATE NOT NULL,
    units_sold INTEGER NOT NULL DEFAULT 0,
    revenue DECIMAL(10,2) NOT NULL DEFAULT 0,
    profit DECIMAL(10,2) NOT NULL DEFAULT 0,
    stock_level INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_code, week_number)
);

CREATE INDEX idx_weekly_sales_product ON weekly_sales(product_code);
CREATE INDEX idx_weekly_sales_week ON weekly_sales(week_start);
```

**Sample Data:**
```sql
INSERT INTO weekly_sales (product_code, week_number, week_start, week_end, units_sold, revenue, profit, stock_level, price) VALUES
('CHR001', 1, '2024-10-01', '2024-10-07', 8, 1039.92, 679.92, 22, 129.99),
('CHR001', 2, '2024-10-08', '2024-10-14', 10, 1299.90, 849.90, 12, 129.99);
```

---

## Table: `recommendations`
Stores AI-generated merchandising recommendations.

```sql
CREATE TABLE recommendations (
    id SERIAL PRIMARY KEY,
    action TEXT NOT NULL,
    reason TEXT NOT NULL,
    product_code VARCHAR(20) REFERENCES products(product_code) ON DELETE SET NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    assigned_to VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE INDEX idx_recommendations_status ON recommendations(status);
CREATE INDEX idx_recommendations_assigned ON recommendations(assigned_to);
CREATE INDEX idx_recommendations_product ON recommendations(product_code);
```

**Sample Data:**
```sql
INSERT INTO recommendations (action, reason, product_code, status) VALUES
('Move Executive Office Chair to front window', 'Strong sales performance warrants premium display location', 'CHR001', 'pending'),
('Bundle Sectional Sofa with Coffee Table', 'Cross-sell opportunity based on purchase patterns', 'SFA001', 'in_progress');
```

---

## Table: `team_members`
Stores staff information for task assignment.

```sql
CREATE TABLE team_members (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(100),
    tasks_completed INTEGER DEFAULT 0,
    tasks_total INTEGER DEFAULT 0,
    success_rate INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_team_members_email ON team_members(email);
CREATE INDEX idx_team_members_active ON team_members(is_active);
```

**Sample Data:**
```sql
INSERT INTO team_members (user_id, name, email, role, tasks_completed, tasks_total, success_rate) VALUES
('sarah', 'Sarah Johnson', 'sarah@furniturestore.com', 'Senior Visual Merchandiser', 8, 9, 89),
('mike', 'Mike Chen', 'mike@furniturestore.com', 'Visual Merchandiser', 12, 16, 75);
```

---

## Table: `action_plans`
Stores generated step-by-step action plans for recommendations.

```sql
CREATE TABLE action_plans (
    id SERIAL PRIMARY KEY,
    recommendation_id INTEGER REFERENCES recommendations(id) ON DELETE CASCADE,
    task TEXT NOT NULL,
    assigned_to VARCHAR(100),
    steps JSONB NOT NULL,
    tools_needed JSONB,
    safety_notes JSONB,
    estimated_time VARCHAR(50),
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_action_plans_recommendation ON action_plans(recommendation_id);
```

**Sample Data:**
```sql
INSERT INTO action_plans (recommendation_id, task, assigned_to, steps, tools_needed, estimated_time) VALUES
(1, 'Move Executive Office Chair to front window', 'sarah', 
 '["Clear the front window display area", "Position chair at 45-degree angle", "Add accent lighting"]',
 '["Furniture dolly", "Spotlight", "Cleaning supplies"]',
 '30-45 minutes');
```

---

## Table: `stock_alerts`
Tracks automated stock alerts and reorder triggers.

```sql
CREATE TABLE stock_alerts (
    id SERIAL PRIMARY KEY,
    product_code VARCHAR(20) REFERENCES products(product_code) ON DELETE CASCADE,
    alert_type VARCHAR(50) NOT NULL CHECK (alert_type IN ('low_stock', 'critical_stock', 'overstock', 'slow_moving')),
    threshold_value INTEGER,
    current_value INTEGER,
    message TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);

CREATE INDEX idx_stock_alerts_product ON stock_alerts(product_code);
CREATE INDEX idx_stock_alerts_unresolved ON stock_alerts(is_resolved) WHERE is_resolved = FALSE;
```

**Sample Data:**
```sql
INSERT INTO stock_alerts (product_code, alert_type, threshold_value, current_value, message) VALUES
('SFA003', 'critical_stock', 10, 4, 'Leather Recliner Sofa stock critically low - reorder immediately');
```

---

## Table: `incoming_deliveries`
Tracks expected stock deliveries.

```sql
CREATE TABLE incoming_deliveries (
    id SERIAL PRIMARY KEY,
    product_code VARCHAR(20) REFERENCES products(product_code) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    expected_date DATE NOT NULL,
    supplier VARCHAR(255),
    order_reference VARCHAR(100),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_transit', 'delivered', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    delivered_at TIMESTAMP
);

CREATE INDEX idx_deliveries_product ON incoming_deliveries(product_code);
CREATE INDEX idx_deliveries_expected ON incoming_deliveries(expected_date);
CREATE INDEX idx_deliveries_status ON incoming_deliveries(status);
```

**Sample Data:**
```sql
INSERT INTO incoming_deliveries (product_code, quantity, expected_date, supplier, status) VALUES
('SFA003', 25, '2024-12-01', 'Premium Furniture Wholesale', 'in_transit'),
('CHR002', 30, '2024-12-05', 'Office Seating Ltd', 'pending');
```

---

## Table: `omniverse_commands`
Logs all 3D scene manipulation commands (optional).

```sql
CREATE TABLE omniverse_commands (
    id SERIAL PRIMARY KEY,
    command_text TEXT NOT NULL,
    parsed_action VARCHAR(100),
    object_name VARCHAR(255),
    location VARCHAR(255),
    executed_by VARCHAR(100),
    status VARCHAR(20) DEFAULT 'executed' CHECK (status IN ('pending', 'executed', 'failed')),
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_omniverse_commands_status ON omniverse_commands(status);
CREATE INDEX idx_omniverse_commands_created ON omniverse_commands(created_at DESC);
```

---

## Relationships Summary

```
products (1) ----< (many) weekly_sales
products (1) ----< (many) recommendations
products (1) ----< (many) stock_alerts
products (1) ----< (many) incoming_deliveries

recommendations (1) ----< (many) action_plans
team_members (1) ----< (many) recommendations (via assigned_to)
```

---

## Migration Steps

### 1. Create Tables
Run the CREATE TABLE statements above in order.

### 2. Migrate Data from In-Memory
```python
# In backend/db.py
def migrate_to_postgres():
    # Connect to Cloud SQL
    conn = get_db_connection()
    
    # Migrate products
    for product_code, data in stock_data.items():
        cursor.execute("""
            INSERT INTO products (product_code, name, colour, category, ...)
            VALUES (%s, %s, %s, %s, ...)
        """, (product_code, data['name'], ...))
    
    # Migrate weekly sales
    for product_code, data in stock_data.items():
        for week in data['weekly_data']:
            cursor.execute("""
                INSERT INTO weekly_sales (product_code, week_number, ...)
                VALUES (%s, %s, ...)
            """, (...))
    
    conn.commit()
```

### 3. Update backend/db.py
Switch `USE_CLOUD_SQL=true` and uncomment PostgreSQL code.

### 4. Update Queries
Replace in-memory operations with SQL queries:
```python
# OLD: in-memory
recommendations = [r for r in _recommendations if r['status'] == 'pending']

# NEW: PostgreSQL
cursor.execute("SELECT * FROM recommendations WHERE status = 'pending'")
recommendations = cursor.fetchall()
```

---

## Performance Optimizations

### Indexes (Already Included Above)
- Product lookups by category, stock level
- Weekly sales by product and date range
- Recommendations by status, assigned user
- Deliveries by expected date

### Partitioning (For Scale)
```sql
-- Partition weekly_sales by month
CREATE TABLE weekly_sales (
    -- columns as before
) PARTITION BY RANGE (week_start);

CREATE TABLE weekly_sales_2024_10 PARTITION OF weekly_sales
    FOR VALUES FROM ('2024-10-01') TO ('2024-11-01');
```

### Materialized Views (For Analytics)
```sql
CREATE MATERIALIZED VIEW product_performance_summary AS
SELECT 
    p.product_code,
    p.name,
    p.category,
    SUM(ws.units_sold) as total_units,
    SUM(ws.revenue) as total_revenue,
    AVG(ws.units_sold) as avg_weekly_sales,
    MAX(ws.week_start) as last_updated
FROM products p
LEFT JOIN weekly_sales ws ON p.product_code = ws.product_code
GROUP BY p.product_code, p.name, p.category;

-- Refresh periodically
REFRESH MATERIALIZED VIEW product_performance_summary;
```

---

## Backup Strategy

```bash
# Daily automated backup
pg_dump -h /cloudsql/PROJECT:REGION:INSTANCE -U user -d visual_merchandiser > backup_$(date +%Y%m%d).sql

# Point-in-time recovery enabled on Cloud SQL
# Retention: 7 days (configurable)
```

---

## Monitoring Queries

```sql
-- Check slow-moving items
SELECT p.name, AVG(ws.units_sold) as avg_weekly
FROM products p
JOIN weekly_sales ws ON p.product_code = ws.product_code
GROUP BY p.product_code, p.name
HAVING AVG(ws.units_sold) < 5;

-- Pending recommendations
SELECT COUNT(*) FROM recommendations WHERE status = 'pending';

-- Stock alerts summary
SELECT alert_type, COUNT(*) FROM stock_alerts WHERE is_resolved = FALSE GROUP BY alert_type;
```
