import { Routes } from '@angular/router';
import { FooterComponent } from './views/footer/footer.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './authentification/login/login.component';
import { RegisterComponent } from './authentification/register/register.component';
import { DashboardComponent } from './views/admin/dashboard/dashboard.component';
import { ForgetPasswordComponent } from './authentification/forget-password/forget-password.component';
import { ListeUserComponent } from './views/admin/user/liste-user/liste-user.component';
import { AddUserComponent } from './views/admin/user/add-user/add-user.component';
import { EditUserComponent } from './views/admin/user/edit-user/edit-user.component';
import { ProjetListComponent } from './views/admin/projets/projet-list/projet-list.component';
import { AddProjectComponent } from './views/admin/projets/add-projet/add-projet.component';
import { EditProjetComponent } from './views/admin/projets/edit-projet/edit-projet.component';
import { SuiviProjetsComponent } from './views/admin/projets/suivi-projet/suivi-projet.component';
import { AssignationProjetComponent } from './views/admin/projets/assignation-projet/assignation-projet.component'; 
import { AddManagerComponent } from './views/admin/managers/add-manager/add-manager.component';
import { AffecterManagerComponent } from './views/admin/managers/affecter-manager/affecter-manager.component';
import { ModifierManagerComponent } from './views/admin/managers/edit-manager/edit-manager.component';
import { ListeManagerComponent } from './views/admin/managers/all-manager/all-manager.component';
import { ProjetsAssignesComponent } from './views/admin/projets/projet-assign/projet-assign.component';
import { GenerateReportComponent } from './views/admin/reports/generate-report/generate-report.component';
import { ExportReportComponent } from './views/admin/reports/export-report/export-report.component';
import { PerfermanceReportComponent } from './views/admin/reports/perfermance-report/perfermance-report.component';
import { TaskReportComponent } from './views/admin/reports/task-report/task-report.component';
import { HrReportComponent } from './views/admin/reports/rh-report/rh-report.component';
import { SettingsComponent } from './views/admin/settings/settings.component';
import { SettingsSComponent } from './views/admin/settings-s/settings-s.component';
import { LogoutComponent } from './authentification/logout/logout.component';
import { NewPasswordComponent } from './authentification/new-password/new-password.component';
import { MailComponent } from './views/admin/mailbox/mailbox.component';
import { ChatMenuComponent } from './views/manager/discussions/chat-menu/chat-menu.component';
import { ChatWindowComponent } from './views/manager/discussions/chat-window/chat-window.component';
import { AuthGuard } from './guards/auth.guard';


import { ManagerDashboardComponent } from './views/manager/dashboard/manager-dashboard/manager-dashboard.component';
import { ListProjetsComponent } from './views/manager/projets/list-projets/list-projets.component';
import { AjouterProjetComponent } from './views/manager/projets/ajouterprojet/ajouterprojet.component';
import { AttentionProjetsComponent } from './views/manager/projets/attention-projets/attention-projets.component';
import { ListeTacheComponent } from './views/manager/taches/liste-tache/liste-tache.component';
import { AssignerTacheComponent } from './views/manager/taches/assigner-tache/assigner-tache.component';
import { ListMembresComponent } from './views/manager/equipe/list-member/list-member.component';
import { RapportProjetComponent } from './views/manager/rapport/rapport-projet/rapport-projet.component';
import { RapportMemberComponent } from './views/manager/rapport/rapport-member/rapport-member.component';
import { TacheCritiqueComponent } from './views/manager/taches/tache-critique/tache-critique.component';
import { MailboxComponent } from './views/manager/mailbox/mailbox.component';
import { ProfileComponent } from './views/manager/profile/profile.component';
import{ObjectiveListComponent } from'./views/manager/objective-list/objective-list.component';
import { GanttManagerComponent } from './views/manager/gantt-manager/gantt-manager.component';




import { DashboardMemberComponent} from './views/members/dashboard-member/dashboard-member.component';
import { MesTachesComponent } from './views/members/mes-taches/mes-taches.component';
import { ProjectsMemberComponent } from './views/members/projects/projects.component';
import { CalendarComponent } from './views/members/calendar/calendar.component';
import { DiscussionsComponent } from './views/members/discussions/discussions.component';
import { DocumentsComponent } from './views/members/documents/documents.component';
import { MemberProfileComponent } from './views/members/profile-member/profile-member.component';
import { ObjectiveMemberComponent } from './views/members/objective-member/objective-member.component';
import { GanttmemberComponent } from './views/members/ganttmember/ganttmember.component';
import { LayoutComponent } from './layout/layout.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    // {path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard]},
    { path: 'register', component: RegisterComponent },
    {
        path: '', component: LayoutComponent,
        children: [
            { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] }
        ]
    },

  { path: 'forget-password', component: ForgetPasswordComponent },
  { path: 'user/list', component: ListeUserComponent },
  { path: 'user/add', component: AddUserComponent },
  { path: 'user/edit', component:EditUserComponent},
  { path: 'projet/list',component:ProjetListComponent},
  { path: 'projet/add', component: AddProjectComponent },
  { path: 'projet/edit' ,component:EditProjetComponent},
  { path: 'projet/suivi' ,component:SuiviProjetsComponent},
  { path: 'projet/assignation' ,component:AssignationProjetComponent},
  { path: 'manager/add' ,component:AddManagerComponent},
  { path: 'manager/affect',component:AffecterManagerComponent},
  { path: 'manager/edit' , component:ModifierManagerComponent},
  { path: 'manager/all' , component:ListeManagerComponent},
  { path: 'manager/assign',component:ProjetsAssignesComponent},
  { path: 'report/generate',component:GenerateReportComponent},
  { path: 'report/export',component:ExportReportComponent},
  { path: 'report/perfermance' , component:PerfermanceReportComponent},
  { path: 'report/task' , component:TaskReportComponent},
  { path: 'report/rh' , component:HrReportComponent},
  { path: 'setting' , component:SettingsComponent},
  { path: 'setting/s' , component:SettingsSComponent},
  { path: 'logout' , component:LogoutComponent},
  { path: 'footer',component:FooterComponent},
  { path: 'newPass',component:NewPasswordComponent},
  {path:'mail',component:MailboxComponent},

{
  path: 'projet/edit/:id',
  component: EditProjetComponent, // standalone
},





{ path:'dashboard-manager' ,component:ManagerDashboardComponent},
{ path:'projetList' , component:ListProjetsComponent},
{ path:'ajouterprojet', component:AjouterProjetComponent},
{ path:'projetsalerte' , component:AttentionProjetsComponent},
{ path:'liste/tache',component:ListeTacheComponent},
{ path:'assigner/tache',component:AssignerTacheComponent},
{ path:'list/member',component:ListMembresComponent},
{ path:'Rapport/projet',component:RapportProjetComponent},
{ path:'rapport/member',component:RapportMemberComponent},
{ path:'tache/critique',component:TacheCritiqueComponent},
{ path:'mailbox',component:MailboxComponent},
{ path: 'chat', component: ChatMenuComponent },
{ path: 'chat/:id', component: ChatWindowComponent },
{ path: 'objectives', component: ObjectiveListComponent }, // Nouveau
{path:'gantt-manager',component:GanttManagerComponent},



{path:'dashboard-member',component:DashboardMemberComponent},
{path:'mes-taches',component:MesTachesComponent},
  { path: 'projets', component: ProjectsMemberComponent },
  { path: 'calendrier', component: CalendarComponent },
  { path: 'discussions', component: DiscussionsComponent },
  { path: 'documents', component: DocumentsComponent },
  { path: 'member-profile', component: MemberProfileComponent },
  {path:'objectives-member',component:ObjectiveMemberComponent},
  {path:'member-gantt',component:GanttmemberComponent},


];