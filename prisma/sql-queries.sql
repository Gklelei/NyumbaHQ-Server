DO $$ BEGIN
    CREATE TYPE USER_ROLES AS ENUM('SUPER-ADMIN', 'LANDLORD', 'CARETAKER');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;   



CREATE TABLE users IF NOT EXISTS (
    id Varchar(255) default "gen_random_uuid()"
    cid Serial 
    name Varchar(255)
    email Varchar(100)
    created_at

    primary KEY(id)
    primary KEY(cid)
    unique(cid)
    unique(email)
)