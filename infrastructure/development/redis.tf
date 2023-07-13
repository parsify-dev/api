resource "docker_container" "redis" {
  image   = "redis:alpine"
  name    = "redis"
  restart = "always"

  ports {
    internal = 6379
    external = 2137
  }
}