resource "fly_app" "parsify_status" {
  name = "parsify-status"
}

# Uncomment and adjust once Fly's Terraform provider supports provisioning shared IP v4 addresses
#
# resource "fly_ip" "parsify_status_ipv4" {
#   app        = fly_app.parsify_status.name
#   type       = "v4"
# }

resource "fly_ip" "parsify_status_ipv6" {
  app  = fly_app.parsify_status.name
  type = "v6"
}

resource "fly_cert" "parsify_status_certificate" {
  app      = fly_app.parsify_status.name
  hostname = "parsifystatus.com"
}

resource "fly_volume" "parsify_status_storage" {
  name   = "storage"
  app    = fly_app.parsify_status.name
  size   = 1
  region = "waw"
}

resource "fly_machine" "parsify_status" {
  app      = fly_app.parsify_status.name
  region   = "waw"
  name     = "parsify-status"
  image    = "louislam/uptime-kuma:1"
  cpus     = 1
  memorymb = 256

  env = {
    HOSTNAME = "0.0.0.0"
  }

  mounts = [
    {
      path      = "/app/data"
      encrypted = true
      size_gb   = 1
      volume    = fly_volume.parsify_status_storage.id
    }
  ]

  services = [
    {
      ports = [
        {
          port     = 80
          handlers = ["http"]
        },
        {
          port     = 443
          handlers = ["tls", "http"]
        }
      ]
      "protocol" : "tcp",
      "internal_port" : 3001
    }
  ]
}