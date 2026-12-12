# 心有灵犀 · 伙伴匹配

按标签找伙伴、组队伍的全栈小项目。前端 Vue3 + Vant，后端 Spring Boot + MyBatis-Plus + Redis。

## 技术栈

| 端 | 技术 |
| --- | --- |
| 前端 | Vue 3、Vue Router、Vant 3、Axios、Vite、TypeScript |
| 后端 | Spring Boot 2.6、MyBatis-Plus、MySQL、Redis、Redisson、Knife4j |
| 环境 | JDK 17、Node.js 16+、Maven 3.8+ |

## 功能一览

- 用户注册 / 登录 / 退出、个人信息修改
- 标签找伙伴、推荐列表、心动匹配（按标签相似度）
- 队伍公开 / 加密、创建 / 更新 / 加入 / 退出 / 解散
- 我创建的队伍、我加入的队伍

## 目录结构

```
xinyoulingxi/
├── backend/          # Spring Boot 后端
│   ├── sql/          # 建表脚本
│   └── src/
└── frontend/         # Vue3 前端
    └── src/
```

## 环境准备

1. 安装 **JDK 17**、**Maven**、**Node.js**、**MySQL 8**、**Redis**
2. 创建数据库并执行脚本：

```bash
mysql -uroot -p < backend/sql/create_table.sql
```

3. 修改后端配置 `backend/src/main/resources/application.yml`：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/xinyoulingxi?serverTimezone=Asia/Shanghai
    username: root
    password: 你的密码
  redis:
    host: localhost
    port: 6379
```

## 启动

### 后端

```bash
cd backend
mvn spring-boot:run
```

- 接口前缀：`http://localhost:8080/api`
- 文档（dev）：`http://localhost:8080/api/doc.html`

### 前端

```bash
cd frontend
npm install
npm run dev
```

- 访问：`http://localhost:3000`
- 开发环境默认请求 `http://localhost:8080/api`，已开启 cookie 跨域

## 主要接口

### 用户 `/user`

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/register` | 注册 |
| POST | `/login` | 登录 |
| POST | `/logout` | 退出 |
| GET | `/current` | 当前用户 |
| POST | `/update` | 更新资料 |
| GET | `/recommend` | 分页推荐 |
| GET | `/match` | 心动匹配 |
| GET | `/search/tags` | 按标签搜人 |

### 队伍 `/team`

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/add` | 创建队伍 |
| POST | `/update` | 更新队伍 |
| GET | `/list` | 队伍列表 |
| POST | `/join` | 加入 |
| POST | `/quit` | 退出 |
| POST | `/delete` | 解散 |
| GET | `/list/my/create` | 我创建的 |
| GET | `/list/my/join` | 我加入的 |

## 常见问题

**编译报 `JCImport.qualid NoSuchFieldError`**  
JDK 与 Lombok 不兼容。项目已固定 `lombok.version=1.18.36`，请用 **JDK 17** 运行。

**登录后立刻未登录**  
前端请用 `localhost` 访问（不要混用 `127.0.0.1`），并确认 Redis 已启动、Session 存 Redis。

**跨域**  
后端已允许 `http://localhost:3000`；前端 `withCredentials: true`。

## License

仅供学习交流。
