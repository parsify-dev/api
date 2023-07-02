# Uncomment and ajust once Fly's Terraform provider supports attaching Postgres databases

# resource "fly_app" "parsify_api" {
#   name = "parsify-api"
# }

# resource "fly_cert" "certificate" {
#   app      = fly_app.parsify_api.name
#   hostname = "api.parsify.app"
# }

# resource "fly_machine" "parsify_api" {
#   app      = fly_app.parsify_api.name
#   region   = "waw"
#   name     = "parsify-api"
#   image    = "nginx"
#   cpus     = 1
#   memorymb = 256

#   env = {
#     DISK_THRESHOLD_PERCENT = "0.95"
#     MEMORY_THRESHOLD_MB    = "250"
#   }

#   services = [
#     {
#       ports = [
#         {
#           port     = 443
#           handlers = ["tls", "http"]
#         },
#         {
#           port     = 80
#           handlers = ["http"]
#         }
#       ]
#       "protocol" : "tcp",
#       "internal_port" : 3000
#     }
#   ]
# }