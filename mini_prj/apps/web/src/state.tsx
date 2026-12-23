import {createContext,useContext,useReducer,type Dispatch,type ReactNode} from 'react';import {z} from 'zod';
export const draftSchema=z.object({title:z.string().trim().min(3).max(100),body:z.string().trim().min(10).max(1500),track:z.enum(['civic','football'])});
export type Draft=z.infer<typeof draftSchema>;export type Story=Draft&{id:string;label:string;ownerId?:string;clientRequestId?:string;petitionCount?:number};
export const initialStories:Story[]=[{id:'harbor-path',title:'A safer path to the harbor',body:'Fictional residents document an imaginary walkway and ask for a community review. This demonstration makes no allegations about real people.',track:'civic',label:'FICTIONAL DOSSIER'},{id:'man-dan-community',title:'Through every result, together',body:'Simulated Man Dan FC matchday notes and supporter stories.',track:'football',label:'SIMULATED MATCHDAY'}];
export interface State{stories:Story[];filter:'all'|'civic'|'football';}
export type Action={type:'sync';stories:Story[]}| {type:'filter';value:State['filter']}|{type:'preview';story:Story}|{type:'replace';stories:Story[]};
export function reducer(state:State,action:Action):State{switch(action.type){case'sync':return {...state,stories:[...action.stories,...state.stories.filter(s=>!/^([a-f0-9]{24})$/.test(s.id))]};case'filter':return {...state,filter:action.value};case'preview':return {...state,stories:[action.story,...state.stories.filter(s=>s.id!==action.story.id)]};case'replace':return {...state,stories:action.stories};}}
const StateContext=createContext<State|undefined>(undefined),DispatchContext=createContext<Dispatch<Action>|undefined>(undefined);
export function PulseProvider({children}:{children:ReactNode}){const [state,dispatch]=useReducer(reducer,{stories:initialStories,filter:'all'});return <DispatchContext.Provider value={dispatch}><StateContext.Provider value={state}>{children}</StateContext.Provider></DispatchContext.Provider>;}
export function usePulse(){const value=useContext(StateContext);if(!value)throw new Error('PulseProvider required');return value;}
export function usePulseDispatch(){const value=useContext(DispatchContext);if(!value)throw new Error('PulseProvider required');return value;}
const empty:Draft={title:'',body:'',track:'civic'};
const FormContext=createContext<{draft:Draft;set:(field:keyof Draft,value:string)=>void;reset:()=>void}|undefined>(undefined);
export function FormProvider({children}:{children:ReactNode}){const [draft,dispatch]=useReducer((s:Draft,a:{field:keyof Draft;value:string}|{reset:true}):Draft=>'reset'in a?empty:{...s,[a.field]:a.value},empty);return <FormContext.Provider value={{draft,set:(field,value)=>dispatch({field,value}),reset:()=>dispatch({reset:true})}}>{children}</FormContext.Provider>;}
export function useDraft(){const form=useContext(FormContext);if(!form)throw new Error('FormProvider required');return form;}
