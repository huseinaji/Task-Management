# Task Management System

## Overview 
### Task Management System adalah REST API sederhana untuk mengelola task (todo).
API ini memungkinkan pengguna untuk:

- Membuat task
- Melihat daftar task dengan pagination & filter
- Mengupdate task
- Menghapus task
- Meng-assign task ke user lain

### Sistem ini juga menerapkan authorization sederhana berbasis role dan ownership:

- User hanya bisa mengupdate task miliknya atau task yang di-assign kepadanya
Admin dapat mengakses semua data
---
## Waktu Pengerjaan 

Estimasi waktu pengerjaan:
> 06/04/2026: 20.00 - 24.00 
> - Setup project & configure local environtment
> - Setup database schema, relation & migration
> - Implementasi user auth & jwt validation  
>--- 
> 07/04/2026: 20.00 - 24.00
> - Implementasi core flow task management
> - Add swagger docs
> - Add testing


## Cara Menjalankan Project
### Clone repository
```
git clone <repo-url>
cd task-management-system
```
### Install dependency
```
npm install
```
### Setup local .env file
```
DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
DB_URL=
```
### Jalankan migration & seeder
```
npm run migrate
npm run seed
```
### Jalankan app
```
npm run start:dev
```
## Keputusan Teknis
### Arsitektur & Code Structure
- Menggunakan Abstraction base service untuk reusable code, 
- Menghindari nama fungsi yang tidak konsisten
- Menghindari duplicate
- Mudah discale
### Database & Relasi
```task -> users (creator)```

```task -> users (assigned)```
### Pagination
- Menggunakan Offset based (limit, offset)
### Error Handling
- Menggunakan HTTP Exception (BadRequestException, ForbiddenException, UnauthorizeException)
### Data Validation
- Menggunakan class-validation & class-transformer untuk memvalidasi input
### API Docs
- Menggunakan swagger documentation dapat dicek di ```/doc```