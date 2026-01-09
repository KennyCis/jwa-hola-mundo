const jwt = require('jsonwebtoken');

//"Llave Secreta" Solo el servidor debe conocerla
const SECRET_KEY = "my_secret_key_123";

//La información que queremos guardar Payload
const payload = {
    username: "Engineering_Student",
    message: "Hello World from JWT!",
    userId: 101
};

//FIRMAR EL TOKEN(Crearlo)
//El token expirará en 1 hora
const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

console.log("------------------------------------------");
console.log("YOUR GENERATED JWT:");
console.log(token);
console.log("------------------------------------------\n");

//VERIFICAR EL TOKEN
try {
    const decodedData = jwt.verify(token, SECRET_KEY);
    console.log("VALID TOKEN. Recovered data:");
    console.log(decodedData);
} catch (error) {
    console.log("INVALID or MODIFIED TOKEN:", error.message);
}