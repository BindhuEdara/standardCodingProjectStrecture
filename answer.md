## 1. Why is db.json not suitable as a database for real projects?
   . Explain the limitations of file-based storage
   . Mention performance, scalability, and reliability issues

_Low performance_
Every request reads and writes the whole file, which is slow.

_Not scalable_
Works only for small data. Large data makes the app very slow.

_No concurrent access_
Multiple users writing at the same time can break the file.

## 2. What are the ideal characteristics of a database system (apart from just storage)?

**Performance**: Retrieves and stores data quickly even with large amounts of data.

**Concurrency**: Allows multiple users to access and modify data at the same time safely.

**Reliability**: Ensures data is always available and not lost unexpectedly.

**Data Integrity**: Keeps data accurate, consistent, and valid at all times.

**Scalability**: Can handle growing data and users without slowing down.

**Fault Tolerance**: Continues working even if hardware or system failures occur.

## 3.How many types of databases are there? What are their use cases or applications?

**1. Relational Databases (SQL)**

Store data in tables with rows and columns.

Use cases: Banking systems, school records, employee management, e-commerce orders.

<Examples: MySQL, PostgreSQL, Oracle.>

**2. Non-Relational Databases (NoSQL)**

Store data in flexible formats like JSON, key-value, or documents.

Use cases: Social media apps, chat apps, real-time analytics, large-scale web apps.

<Examples: MongoDB, Firebase, Redis.>
