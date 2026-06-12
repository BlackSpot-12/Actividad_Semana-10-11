db.createUser({
  user: "coordinador",
  pwd: "Coordinador123*",
  roles: [ { role: "dbAdmin", db: "gestion_academica" } ]
})