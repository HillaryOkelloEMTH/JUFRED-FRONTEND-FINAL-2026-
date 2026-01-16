import { Component, HostListener, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "src/app/core/service/auth.service";
import { Role } from "src/app/core/models/role";
import { UnsubscribeOnDestroyAdapter } from "src/app/shared/UnsubscribeOnDestroyAdapter";
import { TokenStorageService } from "src/app/core/service/token-storage.service";
import { NotificationService } from "src/app/data/services/notification.service";

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';
@Component({
  selector: "app-signin",
  templateUrl: "./signin.component.html",
  styleUrls: ["./signin.component.scss"],
})
export class SigninComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit {
  authForm: FormGroup;
  submitted = false;
  loading = false;
  inactivityTimer: any;
  error = "";
  hide = true;
  idleTimeout: number = 1000 * 60 * 30; // 30 minutes logout.

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private tokenStorage: TokenStorageService,
    private snackbar: NotificationService
  ) {
    super();
  }

  ngOnInit() {
    this.authForm = this.formBuilder.group({
      username: ["", Validators.required],
      password: ["", Validators.required],
    });
    this.startInactivityListener();
  }
  get f() {
    return this.authForm.controls;
  }

  onSubmit() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    this.submitted = true;
    this.loading = true;
    this.error = "";

    if (this.authForm.invalid) {
      this.error = "All fields are needed!";
      return;
    } else {
      this.authService.login(this.authForm.value).subscribe({
        next: (result: any) => {
          if (result.statusCode === 200) {
            const res = result.entity;
            this.tokenStorage.saveToken(res.token);
            this.tokenStorage.saveUser(res);
            const role = res.roles[0].name;

            if (role == Role.Admin) {
              this.router.navigate(['/admin/dashboard']);
            } else if (role == Role.Staff) {
              this.router.navigate(['/staff/dashboard']);
            } else if (role == Role.Collector) {
              this.router.navigate(['/collections/dashboard']);
            } else if (role == Role.SalesPerson) {
              this.router.navigate(['/salesperson/main']);
            } else if (role == Role.Manager) {
              this.router.navigate(['/manager/dashboard']);
            } else if (role == Role.TotalsCollector) {
              this.router.navigate(['/totals-collector/dashboard']);
            } else if (role == Role.ManagingDirector) {
              this.router.navigate(['/managing-director/dashboard']);
            } else if (role == Role.Accountant) {
              this.router.navigate(['/accountant/dashboard']);
            } else {
              this.error = "Username or Password are invalid";
            }



            this.submitted = false;
            this.loading = false;
          }
        },
        error: (err) => {
          if (err) {
            this.error = err;
            this.submitted = false;
            this.loading = false;
          } else {
            this.error = "Server Error";
          }
        },
        complete: () => {}
      });
    }
  }
  startInactivityListener() {

    this.resetInactivityTimer();
    document.addEventListener('mousemove', this.resetInactivityTimer.bind(this));
    document.addEventListener('keydown', this.resetInactivityTimer.bind(this));
    document.addEventListener('click', this.resetInactivityTimer.bind(this));
  }

  resetInactivityTimer() {

    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }


    this.inactivityTimer = setTimeout(() => {
      this.logout();
    }, this.idleTimeout);
  }

  logout() {

    document.removeEventListener('mousemove', this.resetInactivityTimer.bind(this));
    document.removeEventListener('keydown', this.resetInactivityTimer.bind(this));
    document.removeEventListener('click', this.resetInactivityTimer.bind(this));

    this.tokenStorage.signOut();
    this.router.navigate(['/authentication/signin']);
    this.snackbar.alertWarning("Session expired due to inactivity. You have been logged out.")
  }

}
