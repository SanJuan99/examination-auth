# Examination Auth i Backend med Node.js

Denna examiniation ligger till grund för att komplettera auth-delen i kursen _Backend med Node.js_. Det är en ytterst liten examination där ni tillhandahålls med startkod för att enklare komma igång. Jag vill att ni använder denna startkod, håller er till dokumentationen nedan gällande url:er, samt vilken data som varje anrop tar emot och returnerar.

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

## Krav för godkänt

- Endast en inloggad användare får hämta produkter
- Endast en inloggad admin får lägga till nya produkter
- Middlewares för att verifiera token, samt användarroll
- Kryptera lösenord med hjälp av _bcrypt_
- Håll er till dokumentationen EXAKT som den är skriven

## Inlämning

Maila mig (jesper.nyberg@zocom.se) länken till ert eget repo senast den 31/8-2025. Glöm inte lägga till mig som collaborator om ert repo är privat (**Santosnr6**).
