# Examination Auth i Backend med Node.js

## API dokumentation

**Method** : `POST`

**URL** : `/api/auth/register`

**Body** :

```
{
    "username" : enter username here
    "password" : enter password here,
    "role" : enter role here
}
```

**Description** : Returns success message, along with appropriate status code

<hr>

**Method** : `POST`

**URL** : `/api/auth/login`

**Body** :

```
{
    "username" : enter username here
    "password" : enter password here
}
```

**Description** : Returns success message, along with appropriate status code, AND an authToken

<hr>

**Method** : `GET`

**URL** : `/api/products`

**Headers** : `Authorization : 'Bearer token'`

**Description** : If token is accepted, a list of all products is returned

<hr>

**Method** : `POST`

**URL** : `/api/products`

**Headers** : `Authorization : 'Bearer token'`

**Body** :

```
{
    "name" : enter name here
    "price" : enter price here
}
```

**Description** : If token is accepted (user exist AND is admin), a success message is returned, along with the newly created product, and an appropriate status code. Product Id is generated in code.

<hr>

**Endpoints**

1. Register new user

Method: POST

URL: /api/auth/register

<hr>

2. Logga in

Method: POST

URL: /api/auth/login

<hr>

3. Hämta produkter

Method: GET

URL: /api/products

Headers:

Authorization: Bearer <authToken>

<hr>

4. Skapa ny produkt

Method: POST

URL: /api/products

Headers:

Authorization: Bearer <adminToken>
Content-Type: application/json