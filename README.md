## Docker-образ сервера

Сервер из лабораторной работы №6 опубликован в GitHub Container Registry:

`ghcr.io/roman6633566/lab6-football/football-api:latest`

### Запуск сервера

```bash
docker run -p 8000:8000 ghcr.io/roman6633566/lab6-football/football-api:latest
