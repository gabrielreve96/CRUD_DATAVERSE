import dotenv from "dotenv";
dotenv.config();


type ENTITY_SET = 'crcd7_productoses' | 'proveedores' | 'customers';

interface Config {
    PORT: number;
    NODE_ENV: string;
    JWT_SECRET: string;
    DATABASE_URL: string;
    TENANT_ID: string;
    CLIENT_ID: string;
    CLIENT_SECRET: string;
    DATAVERSE_URL: string;
    WEBAPI_URL: string;
    ENTITY_SET: ENTITY_SET;

}

// Función para validar variables de entorno requeridas
const validateEnvironmentVariables = (): void => {
    const requiredVars = [
        'TENANT_ID',
        'CLIENT_ID', 
        'CLIENT_SECRET',
        'DATAVERSE_URL',
        'WEBAPI_URL',
        'ENTITY_SET',
        'JWT_SECRET'
    ];

    const missingVars = requiredVars.filter(varName => !process.env[varName]);

    if (missingVars.length > 0) {
        console.error('❌ Error: Faltan las siguientes variables de entorno requeridas:');
        missingVars.forEach(varName => {
            console.error(`   - ${varName}`);
        });
        console.error('\n💡 Crea un archivo .env basado en .env.example');
        process.exit(1);
    }

    console.log('✅ Todas las variables de entorno están configuradas correctamente');
};

// Validar variables al cargar el módulo
validateEnvironmentVariables();

export const config: Config = {
    PORT: parseInt(process.env.PORT || '3000'),
    NODE_ENV: process.env.NODE_ENV || 'development',
    JWT_SECRET: process.env.JWT_SECRET!,
    DATABASE_URL: process.env.DATABASE_URL || '',
    TENANT_ID: process.env.TENANT_ID!,
    CLIENT_ID: process.env.CLIENT_ID!,
    CLIENT_SECRET: process.env.CLIENT_SECRET!,
    DATAVERSE_URL: process.env.DATAVERSE_URL!,
    WEBAPI_URL: process.env.WEBAPI_URL!,
    ENTITY_SET: process.env.ENTITY_SET! as ENTITY_SET
};