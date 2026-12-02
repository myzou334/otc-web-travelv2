# Conectar la web a Supabase

Se hace una sola vez. Lleva unos 15 minutos.

## 1. Crear el proyecto

1. Entrá a [supabase.com](https://supabase.com) y creá una cuenta (podés usar el mail de la empresa).
2. **New project**. Nombre: `otc-travel-club`. Región: **South America (São Paulo)**.
3. Elegí una contraseña de base de datos y **guardala en un lugar seguro** (no se usa en la web).

## 2. Crear las tablas

1. En el proyecto: **SQL Editor → New query**.
2. Pegá **todo** el contenido de `supabase/migrations/0001_inicial.sql` y tocá **Run**.
3. Tiene que decir *Success*. Se crean: `viajes`, `pedidos`, `suscriptores`, `admins` y el lugar para las fotos.
4. **New query** otra vez: pegá todo `supabase/migrations/0002_permisos.sql` y tocá **Run**. Da los permisos de lectura y escritura justos (sin esto la web da "permission denied").

## 3. Cerrar el registro público

**Authentication → Sign In / Providers**: desactivá **Allow new users to sign up**.
Así nadie puede crearse una cuenta sola: los usuarios del panel los creás vos.

## 4. Crear el usuario del panel

1. **Authentication → Users → Add user → Create new user**.
2. Mail y contraseña de quien va a cargar los viajes. Tildá **Auto Confirm User**.
3. Copiá el **User UID** que aparece en la lista.
4. En **SQL Editor** corré (reemplazando el UID):

   ```sql
   insert into public.admins (user_id) values ('PEGÁ-ACÁ-EL-USER-UID');
   ```

Para sumar otra persona al panel, repetí este paso.

## 5. Pasar las claves a la web

1. **Project Settings → API Keys**: copiá la **Publishable key**. Y del botón **Connect** (o **Data API**), la **Project URL**: `https://<id>.supabase.co` (si pegás la que termina en `/rest/v1/` también anda).
   ⚠️ Nunca copies la *secret* / *service_role* key.
2. En la carpeta del proyecto, copiá `.env.example` como `.env.local` y pegá los dos valores.
3. Reiniciá `npm run dev`.

Listo: la web lee los viajes de Supabase y el panel queda en `/admin`.

## Cómo se usa el panel

- **/admin** → entrar con el mail y la contraseña del paso 4.
- **Cargar un viaje nuevo** → completar y tildar **Publicado** para que se vea en la web.
- Para sacar un viaje sin borrarlo: editarlo y destildar **Publicado**.
- Los viajes cuya fecha de salida ya pasó dejan de mostrarse solos.
- **Pedidos de llamado**: la lista de "Que me llamen". Tocá **Ya lo llamé** al llamar.
- **Mails para promociones**: los que dieron su consentimiento. **Descargar la lista** baja un archivo para Excel o para la herramienta de mails (Mailchimp, Brevo, etc.).
