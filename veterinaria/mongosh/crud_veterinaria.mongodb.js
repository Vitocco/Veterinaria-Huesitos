// ==================== BASE Y COLECCIÓN ====================

use('veterinaria_db')  

db.createCollection("mascotas")

// ==================== CREATE ====================

db.mascotas.insertOne({
  nombre: "Rocky",
  especie: "Canino",
  raza: "Labrador Retriever",
  sexo: "M",
  fechaNacimiento: ISODate("2021-03-15"),
  peso: 30,
  dueno: {
    nombre: "Maria Fernanda Soto",
    rut: "12345678-9",
    telefono: "+56912345678",
    email: "mfsoto@correo.cl",
    comuna: "Providencia"
  },
  consultas: [
    { _id: new ObjectId(), fecha: ISODate("2026-08-01"), motivo: "Control anual", veterinario: "Dr. Felipe Rojas",
      diagnostico: "Estado de salud normal", tratamiento: "", costo: 15000 },
    { _id: new ObjectId(), fecha: ISODate("2026-08-20"), motivo: "Vomitos y decaimiento", veterinario: "Dr. Felipe Rojas",
      diagnostico: "Gastroenteritis leve y deshidratacion moderada",
      tratamiento: "Metronidazol 250mg cada 12h por 5 dias y suero oral", costo: 40000 }
  ],
  createdAt: new Date()
})

db.mascotas.insertMany([
  {
    nombre: "Luna", especie: "Felino", raza: "Siames", sexo: "H",
    fechaNacimiento: ISODate("2022-07-10"), peso: 4,
    dueno: { nombre: "Maria Fernanda Soto", rut: "12345678-9", telefono: "+56912345678",
             email: "mfsoto@correo.cl", comuna: "Providencia" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-08-05"), motivo: "Alergia en la piel", veterinario: "Dr. Sebastian Lagos",
        diagnostico: "Dermatitis alergica", tratamiento: "Cetirizina 5mg cada 24h por 7 dias", costo: 22000 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Toby", especie: "Canino", raza: "Poodle", sexo: "M",
    fechaNacimiento: ISODate("2020-11-02"), peso: 8,
    dueno: { nombre: "Jorge Andres Pizarro", rut: "13456789-0", telefono: "+56923456789",
             email: "jpizarro@correo.cl", comuna: "Las Condes" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-08-10"), motivo: "Cirugia de esterilizacion", veterinario: "Dra. Valentina Torres",
        diagnostico: "Post operatorio esterilizacion", tratamiento: "Meloxicam 0.1mg/kg cada 24h por 3 dias", costo: 65000 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Mia", especie: "Felino", raza: "Persa", sexo: "H",
    fechaNacimiento: ISODate("2023-01-20"), peso: 5,
    dueno: { nombre: "Carolina Ibanez Reyes", rut: "14567890-1", telefono: "+56934567890",
             email: "cibanez@correo.cl", comuna: "Vina del Mar" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-08-12"), motivo: "Vacunacion", veterinario: "Dr. Felipe Rojas",
        diagnostico: "Aplicacion vacuna triple felina", tratamiento: "", costo: 18000 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Zeus", especie: "Canino", raza: "Bulldog Frances", sexo: "M",
    fechaNacimiento: ISODate("2019-05-30"), peso: 12,
    dueno: { nombre: "Roberto Munoz Saez", rut: "15678901-2", telefono: "+56945678901",
             email: "rmunoz@correo.cl", comuna: "Concepcion" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-08-15"), motivo: "Revision dental", veterinario: "Dr. Sebastian Lagos",
        diagnostico: "Sarro dental moderado", tratamiento: "Limpieza dental", costo: 30000 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Nube", especie: "Conejo", raza: "Conejo Holandes", sexo: "H",
    fechaNacimiento: ISODate("2022-09-12"), peso: 2,
    dueno: { nombre: "Daniela Castro Vidal", rut: "16789012-3", telefono: "+56956789012",
             email: "dcastro@correo.cl", comuna: "Temuco" },
    consultas: [],
    createdAt: new Date()
  },
  {
    nombre: "Max", especie: "Canino", raza: "Pastor Aleman", sexo: "M",
    fechaNacimiento: ISODate("2023-04-02"), peso: 25,
    dueno: { nombre: "Pedro Gomez", rut: "17890123-4", telefono: "+56967890123",
             email: "pgomez@correo.cl", comuna: "Maipu" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-09-03"), motivo: "Cojera pata trasera", veterinario: "Dra. Valentina Torres",
        diagnostico: "Esguince leve", tratamiento: "Reposo y antiinflamatorio", costo: 25000 },
      { _id: new ObjectId(), fecha: ISODate("2026-09-17"), motivo: "Control de cojera", veterinario: "Dra. Valentina Torres",
        diagnostico: "Recuperacion completa", tratamiento: "", costo: 12000 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Michi", especie: "Felino", raza: "Comun europeo", sexo: "M",
    fechaNacimiento: ISODate("2018-06-21"), peso: 6,
    dueno: { nombre: "Camila Rojas", rut: "18901234-5", telefono: "+56978901234",
             email: "crojas@correo.cl", comuna: "La Florida" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-09-08"), motivo: "Herida por pelea", veterinario: "Dr. Felipe Rojas",
        diagnostico: "Herida superficial", tratamiento: "Limpieza y antibiotico", costo: 21600 }
    ],
    createdAt: new Date()
  },
  {
    nombre: "Kiwi", especie: "Ave", raza: "Canario", sexo: "M",
    fechaNacimiento: ISODate("2025-01-10"), peso: 0.1,
    dueno: { nombre: "Javiera Soto", rut: "19012345-6", telefono: "+56989012345",
             email: "jsoto@correo.cl", comuna: "Nunoa" },
    consultas: [],
    createdAt: new Date()
  },
  {
    nombre: "Bruno", especie: "Canino", raza: "Beagle", sexo: "M",
    fechaNacimiento: ISODate("2020-02-14"), peso: 18,
    dueno: { nombre: "Andres Munoz", rut: "20123456-7", telefono: "+56990123456",
             email: "amunoz@correo.cl", comuna: "Santiago" },
    consultas: [
      { _id: new ObjectId(), fecha: ISODate("2026-10-01"), motivo: "Vacunacion", veterinario: "Dr. Felipe Rojas",
        diagnostico: "Aplicacion vacuna octuple", tratamiento: "", costo: 18000 }
    ],
    createdAt: new Date()
  }
])

// ==================== READ ====================

db.mascotas.find()

db.mascotas.findOne()

db.mascotas.find({ especie: "Canino" })

db.mascotas.find({ sexo: { $eq: "H" } })

db.mascotas.find({ especie: { $ne: "Canino" } })

db.mascotas.find({ "dueno.comuna": "Providencia" })

db.mascotas.find({ "consultas.veterinario": "Dra. Valentina Torres" })

db.mascotas.find({ "consultas.costo": { $gt: 20000 } })

db.mascotas.find({ peso: { $gte: 5, $lte: 20 } })

db.mascotas.find({ especie: { $in: ["Felino", "Ave"] } })

db.mascotas.find({ especie: { $nin: ["Canino", "Felino"] } })

db.mascotas.find({
  $and: [
    { especie: "Canino" },
    { peso: { $gt: 20 } }
  ]
})

db.mascotas.find({
  $or: [
    { especie: "Conejo" },
    { peso: { $lt: 3 } }
  ]
})

db.mascotas.find({
  $and: [
    { $or: [{ especie: "Canino" }, { peso: { $gt: 20 } }] },
    { "dueno.comuna": { $ne: "Providencia" } }
  ]
})

db.mascotas.find({
  consultas: {
    $elemMatch: { veterinario: "Dr. Felipe Rojas", costo: { $gt: 20000 } }
  }
})

db.mascotas.find({}).sort({ fechaNacimiento: -1 }).limit(1)

// ==================== UPDATE ====================

db.mascotas.updateOne(
  { nombre: "Rocky" },
  { $set: { "dueno.telefono": "+56911112222" } }
)

db.mascotas.updateOne(
  { nombre: "Nube" },
  {
    $push: {
      consultas: {
        _id: new ObjectId(), fecha: new Date(), motivo: "Control general",
        veterinario: "Dr. Sebastian Lagos", diagnostico: "Sano", tratamiento: "", costo: 14000
      }
    }
  }
)

db.mascotas.updateOne(
  { nombre: "Coco" },
  {
    $set: {
      especie: "Ave", raza: "Cacatua", sexo: "H",
      dueno: { nombre: "Ana Perez", rut: "11111111-1", comuna: "Macul" },
      consultas: []
    },
    $inc: { peso: 0.4 }
  },
  { upsert: true }
)

// ==================== DELETE ====================

db.mascotas.deleteOne({ nombre: "Kiwi" })
