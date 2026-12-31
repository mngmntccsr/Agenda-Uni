import { TIMETABLES,isPaused,todayRome } from '../lib/config';
// Stampa gli id degli orari da scaricare oggi (quelli non in pausa), separati da virgola. Usato dal workflow.
const today=todayRome();
console.log(TIMETABLES.filter(t=>!isPaused(t,today)).map(t=>t.id).join(','));
