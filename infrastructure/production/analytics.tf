resource "fly_app" "parsify_analytics" {
  name = "parsify-analytics"
}

# Uncomment and adjust once Fly's Terraform provider supports provisioning shared IP v4 addresses
#
# resource "fly_ip" "parsify_analytics_ipv4" {
#   app        = fly_app.parsify_analytics.name
#   type       = "v4"
# }

resource "fly_ip" "parsify_analytics_ipv6" {
  app  = fly_app.parsify_analytics.name
  type = "v6"
}

resource "fly_cert" "certificate" {
  app      = fly_app.parsify_analytics.name
  hostname = "analytics.parsify.app"
}

resource "fly_machine" "parsify_analytics" {
  app      = fly_app.parsify_analytics.name
  region   = "waw"
  name     = "parsify-analytics"
  image    = "docker.umami.dev/umami-software/umami:postgresql-latest"
  cpus     = 1
  memorymb = 512

  env = {
    HOSTNAME = "0.0.0.0"
  }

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
      "internal_port" : 3000
    }
  ]
}