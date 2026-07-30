import { Routes } from '@angular/router';
import { ListaWifi } from './components/lista-wifi/lista-wifi';
import { ListaAdministradores } from './components/lista-administradores/lista-administradores';
import { ListaServidores } from './components/lista-servidores/lista-servidores';
import { ListaNas } from './components/lista-nas/lista-nas';
import { ListaWeblogic } from './components/lista-weblogic/lista-weblogic';
import { ListaCorreos } from './components/lista-correos/lista-correos';
import { ListaInstrucciones } from './components/lista-instrucciones/lista-instrucciones';
import { ListaDespliegues } from './components/lista-despliegues/lista-despliegues';
import { Login } from './components/login/login';
import { authGuard } from './guards/guards';

export const routes: Routes = [
    { 
        path: 'wifi', 
        component: ListaWifi,
        canActivate: [authGuard]
    },
    { 
        path: 'administradores', 
        component: ListaAdministradores,
        canActivate: [authGuard]
    },
    { 
        path: 'servidores', 
        component: ListaServidores,
        canActivate: [authGuard]
    },
    { 
        path: 'nas', 
        component: ListaNas,
        canActivate: [authGuard]
    },
    { 
        path: 'weblogic', 
        component: ListaWeblogic,
        canActivate: [authGuard]
    },
    { 
        path: 'correos', 
        component: ListaCorreos,
        canActivate: [authGuard]
    },
    { 
        path: 'instrucciones', 
        component: ListaInstrucciones,
        canActivate: [authGuard]
    },
    { 
        path: 'despliegues', 
        component: ListaDespliegues,
        canActivate: [authGuard]
    },
    {
        path: 'login',
        component: Login
    },
    { 
        path: '', 
        redirectTo: 'wifi', 
        pathMatch: 'full' 
    }
];
