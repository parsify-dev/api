terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "unix:///var/run/docker.sock"
}

resource "docker_container" "db" {
  image   = "postgres:alpine"
  name    = "db"
  restart = "always"
  env     = ["POSTGRES_PASSWORD=postgres"]

  ports {
    internal = 5432
    external = 1337
  }
}