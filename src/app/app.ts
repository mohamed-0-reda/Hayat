import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AREAS, DOCTORS, REPORTS, SPECIALTIES, TRIAGE, Doctor } from './core/medic-data';

@Component({selector:'app-root',imports:[FormsModule],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App{
  areas=AREAS; specialties=SPECIALTIES; triage=TRIAGE; reports=REPORTS;
  view=signal<'home'|'triage'|'reports'|'doctor'|'admin'>('home');
  area=signal('شبرا الخيمة'); widened=signal(false);
  specialty=signal('الكل'); query=signal(''); sort=signal('rating');
  selected=signal<Doctor|null>(null); slot=signal(''); patientName=signal(''); booked=signal<any[]>([]);
  toast=signal(''); triageResult=signal<any>(null); emergency=signal(false);
  doctors=computed(()=>{
    let list=DOCTORS.filter(d=>d.verified);
    if(!this.widened()) list=list.filter(d=>d.area===this.area());
    if(this.specialty()!=='الكل') list=list.filter(d=>d.specialty===this.specialty());
    if(this.query()) list=list.filter(d=>d.name.includes(this.query())||d.specialty.includes(this.query()));
    return [...list].sort((a,b)=>this.sort()==='fee'?a.fee-b.fee:b.rating-a.rating);
  });
  setArea(a:string){this.area.set(a);this.widened.set(false);}
  pickTriage(t:any){this.emergency.set(false);this.triageResult.set(t);}
  book(){ if(!this.selected()||!this.slot()||!this.patientName().trim()){this.toast.set('اكتب اسمك واختار معاد الأول');return;}
    this.booked.update(b=>[{doctor:this.selected()!.name,slot:this.slot(),name:this.patientName(),area:this.selected()!.area},...b]);
    this.toast.set('اتحجز معادك بنجاح ✅ هنبعتلك تأكيد واتساب'); this.selected.set(null); this.slot.set(''); }
  go(v:any){this.view.set(v);window.scrollTo({top:0,behavior:'smooth'});}
}
