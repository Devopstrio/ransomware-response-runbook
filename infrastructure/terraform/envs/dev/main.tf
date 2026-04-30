module "incident_db" {
  source = "./modules/database"

  db_name = "ransomware_response_metadata"
}

module "response_queue" {
  source = "./modules/redis"

  cluster_mode = false
}

module "ir_monitoring" {
  source = "./modules/monitoring"

  retention_days = 365
}

resource "kubernetes_namespace" "security_ops" {
  metadata {
    name = "ransomware-response"
    labels = {
      "security.ops/managed" = "true"
    }
  }
}

resource "kubernetes_config_map" "response_configs" {
  metadata {
    name      = "global-response-configs"
    namespace = kubernetes_namespace.security_ops.metadata[0].name
  }

  data = {
    "detection-threshold" = "0.85"
    "mttc-sla-seconds"    = "1800"
    "auto-isolate"        = "true"
  }
}
