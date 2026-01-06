import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { 
  faHome, 
  faCube, 
  faBrain, 
  faChartLine,
  faInfoCircle,
  faUser,
  faUserMd,
  faArrowRight,
  faCheckCircle,
  faExclamationTriangle,
  faWeight,
  faComments,
  faUserFriends,
  faLightbulb,
  faCalendarCheck,
  faClipboardCheck,
  faHospitalUser,
  faRobot,
  faMicroscope,
  faUserShield,
  faUserNurse,
  faChild,
  faHospital,
  faSchool,
  faBook,
  faShield,
  faLock,
  faChartPie,
  faChevronRight,
  faFileMedical,
  faClipboardList,
  faBell,
  faChartBar,
  faStethoscope
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule],
  template: `
    <!-- TOP NAV -->
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200/80 shadow-sm">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <!-- Brand -->
        <div class="flex items-center gap-3 cursor-pointer hover:-translate-y-0.5 transition-transform" 
             routerLink="/" (click)="setActiveLink('home')">
          <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <fa-icon [icon]="faChildIcon" class="text-white text-lg"></fa-icon>
          </div>
          <div>
            <h1 class="text-xl font-bold bg-gradient-to-r from-gray-900 to-indigo-700 bg-clip-text text-transparent">
              NeoGrow
            </h1>
            <p class="text-xs text-gray-600 font-medium">AI Child Development Tracker</p>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center gap-6 ml-auto">
          <a class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
             routerLink="/" 
             [class.active]="activeLink === 'home'" 
             (click)="setActiveLink('home')">
            <fa-icon [icon]="faHomeIcon" class="text-sm opacity-80"></fa-icon>
            <span>Overview</span>
          </a>
          <a class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
             routerLink="/modules" 
             [class.active]="activeLink === 'modules'" 
             (click)="setActiveLink('modules')">
            <fa-icon [icon]="faCubeIcon" class="text-sm opacity-80"></fa-icon>
            <span>Modules</span>
          </a>
          <a class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
             routerLink="/ai-engine" 
             [class.active]="activeLink === 'ai-engine'" 
             (click)="setActiveLink('ai-engine')">
            <fa-icon [icon]="faBrainIcon" class="text-sm opacity-80"></fa-icon>
            <span>AI Engine</span>
          </a>
          <a class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
             routerLink="/dashboard" 
             [class.active]="activeLink === 'dashboard'" 
             (click)="setActiveLink('dashboard')">
            <fa-icon [icon]="faChartLineIcon" class="text-sm opacity-80"></fa-icon>
            <span>Dashboards</span>
          </a>
          <a class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
             routerLink="/about" 
             [class.active]="activeLink === 'about'" 
             (click)="setActiveLink('about')">
            <fa-icon [icon]="faInfoCircleIcon" class="text-sm opacity-80"></fa-icon>
            <span>About</span>
          </a>
        </nav>

        <!-- Actions -->
        <div class="flex items-center gap-3">
          <a routerLink="/auth/login" 
             class="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-colors">
            <fa-icon [icon]="faUserIcon" class="text-sm"></fa-icon>
            Login
          </a>
          <button routerLink="/auth/register/parent"
                  class="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5">
            Get Started
            <fa-icon [icon]="faArrowRightIcon" class="text-xs"></fa-icon>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <!-- HERO SECTION -->
      <section class="mb-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Left Content -->
          <div>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-medium mb-4">
              <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <fa-icon [icon]="faBrainIcon" class="text-sm"></fa-icon>
              AI-Enabled Early Development Insights
            </div>

            <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Track Every Milestone with <span class="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Intelligent Precision</span>
            </h2>

            <p class="text-lg text-gray-700 mb-6 font-medium">
              Comprehensive monitoring from growth charts to emotional patterns – one intelligent platform for early childhood insights.
            </p>

            <p class="text-gray-600 mb-8 leading-relaxed">
              Track growth, milestones, emotions, sleep, diet and learning patterns in one unified
              AI-powered pediatric dashboard. Identify developmental gaps early and guide every child
              towards healthier, happier growth.
            </p>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap gap-4 mb-10">
              <a routerLink="/auth/register/parent"
                 class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-1">
                <fa-icon [icon]="faUserIcon" class="text-sm"></fa-icon>
                Start as Parent
              </a>
              <a routerLink="/auth/register/doctor"
                 class="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors">
                <fa-icon [icon]="faUserMdIcon" class="text-sm"></fa-icon>
                Doctor / Therapist Portal
              </a>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-4 max-w-md">
              <div *ngFor="let stat of stats" 
                   class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <p class="text-2xl font-bold text-gray-900 mb-1">{{ stat.value }}</p>
                <p class="text-xs text-gray-600 font-medium">{{ stat.label }}</p>
              </div>
            </div>
          </div>

          <!-- Right Content - Dashboard Preview -->
          <div class="relative">
            <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 shadow-2xl border border-gray-200/50">
              <!-- Dashboard Header -->
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-gray-900">Sample Child Dashboard</h3>
                <span class="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                  Live Data
                </span>
              </div>

              <!-- Child Card -->
              <div class="bg-white rounded-xl p-5 shadow-lg mb-6">
                <!-- Child Header -->
                <div class="flex items-center gap-3 mb-6">
                  <div class="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                    AS
                  </div>
                  <div class="flex-1">
                    <h4 class="font-bold text-gray-900">Anaya Sharma • 3 years</h4>
                    <p class="text-sm text-gray-500">Last updated: 2 days ago</p>
                  </div>
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full flex items-center gap-1">
                    <fa-icon [icon]="faCheckCircleIcon" class="text-xs"></fa-icon>
                    Low Risk
                  </span>
                </div>

                <!-- Metrics Grid -->
                <div class="grid grid-cols-3 gap-4 mb-6">
                  <div class="p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-center gap-2 mb-2">
                      <fa-icon [icon]="faWeightIcon" class="text-gray-600 text-sm"></fa-icon>
                      <p class="text-xs font-medium text-gray-600">Growth</p>
                    </div>
                    <p class="font-semibold text-gray-900 mb-2">Within range</p>
                    <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div class="h-full w-3/4 bg-emerald-500"></div>
                    </div>
                  </div>

                  <div class="p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-center gap-2 mb-2">
                      <fa-icon [icon]="faCommentsIcon" class="text-gray-600 text-sm"></fa-icon>
                      <p class="text-xs font-medium text-gray-600">Speech</p>
                    </div>
                    <p class="font-semibold text-amber-700 mb-2 flex items-center gap-1">
                      <fa-icon [icon]="faExclamationTriangleIcon" class="text-xs"></fa-icon>
                      Slight delay
                    </p>
                    <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div class="h-full w-2/5 bg-amber-500"></div>
                    </div>
                  </div>

                  <div class="p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-center gap-2 mb-2">
                      <fa-icon [icon]="faUserFriendsIcon" class="text-gray-600 text-sm"></fa-icon>
                      <p class="text-xs font-medium text-gray-600">Social</p>
                    </div>
                    <p class="font-semibold text-gray-900 mb-2">Engaged</p>
                    <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div class="h-full w-4/5 bg-blue-500"></div>
                    </div>
                  </div>
                </div>

                <!-- AI Insight -->
                <div class="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-dashed border-indigo-200 rounded-xl">
                  <div class="flex items-center gap-2 mb-2">
                    <fa-icon [icon]="faLightbulbIcon" class="text-indigo-600"></fa-icon>
                    <span class="text-sm font-semibold text-indigo-800">AI Insight</span>
                  </div>
                  <p class="text-sm text-gray-700">
                    Practice 10 mins of naming games daily to support speech development.
                  </p>
                </div>
              </div>

              <!-- Mini Cards -->
              <div class="grid grid-cols-3 gap-4">
                <div class="bg-gray-900 text-gray-100 p-4 rounded-xl">
                  <div class="flex items-center gap-2 mb-3">
                    <fa-icon [icon]="faCalendarCheckIcon" class="text-blue-400"></fa-icon>
                    <h4 class="text-sm font-semibold">Upcoming</h4>
                  </div>
                  <p class="text-sm mb-2">Vaccination: MMR Dose 2</p>
                  <span class="text-xs text-gray-400">Due in 5 days</span>
                </div>

                <div class="bg-gray-900 text-gray-100 p-4 rounded-xl">
                  <div class="flex items-center gap-2 mb-3">
                    <fa-icon [icon]="faClipboardCheckIcon" class="text-emerald-400"></fa-icon>
                    <h4 class="text-sm font-semibold">Milestones</h4>
                  </div>
                  <p class="text-sm mb-2">84% milestones on track</p>
                  <span class="text-xs text-gray-400">3 flagged for review</span>
                </div>

                <div class="bg-gray-900 text-gray-100 p-4 rounded-xl">
                  <div class="flex items-center gap-2 mb-3">
                    <fa-icon [icon]="faHospitalUserIcon" class="text-purple-400"></fa-icon>
                    <h4 class="text-sm font-semibold">Appointments</h4>
                  </div>
                  <p class="text-sm mb-2">Dr. Meera (Pediatrician)</p>
                  <span class="text-xs text-gray-400">Review on 18 Dec</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- AI HIGHLIGHT STRIP -->
      <section class="mb-16">
        <div class="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <span class="px-4 py-2 bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-sm font-medium rounded-full flex items-center gap-2">
              <fa-icon [icon]="faRobotIcon"></fa-icon>
              AI Engine
            </span>
            <p class="text-gray-300 text-lg font-medium">
              From raw observations to meaningful developmental insights
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <span class="px-4 py-2 bg-gray-800 text-gray-200 text-sm font-medium rounded-full flex items-center gap-2 border border-gray-700">
              <fa-icon [icon]="faChartLineIcon" class="text-sm"></fa-icon>
              Milestone prediction
            </span>
            <span class="px-4 py-2 bg-gray-800 text-gray-200 text-sm font-medium rounded-full flex items-center gap-2 border border-gray-700">
              <fa-icon [icon]="faMicroscopeIcon" class="text-sm"></fa-icon>
              Pattern detection
            </span>
            <span class="px-4 py-2 bg-gray-800 text-gray-200 text-sm font-medium rounded-full flex items-center gap-2 border border-gray-700">
              <fa-icon [icon]="faExclamationTriangleIcon" class="text-sm"></fa-icon>
              Risk flagging
            </span>
            <span class="px-4 py-2 bg-gray-800 text-gray-200 text-sm font-medium rounded-full flex items-center gap-2 border border-gray-700">
              <fa-icon [icon]="faLightbulbIcon" class="text-sm"></fa-icon>
              Personalized guidance
            </span>
          </div>
        </div>
      </section>

      <!-- MODULES SECTION -->
      <section class="mb-20">
        <div class="mb-10">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">End-to-End Development Tracking Modules</h2>
          <p class="text-lg text-gray-600 max-w-3xl">
            Designed around real pediatric workflows – from parent journaling to doctor diagnosis and admin control.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article *ngFor="let m of modules" 
                   class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
              <fa-icon [icon]="m.icon" class="text-indigo-600 text-lg"></fa-icon>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">{{ m.title }}</h3>
            <p class="text-gray-600 text-sm mb-4 leading-relaxed">{{ m.desc }}</p>
            <div class="flex flex-wrap gap-2">
              <span *ngFor="let t of m.tags" 
                    class="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                {{ t }}
              </span>
            </div>
          </article>
        </div>
      </section>

      <!-- ROLE-BASED EXPERIENCES -->
      <section class="mb-20">
        <div class="mb-10">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Different Views for Parents, Doctors & Admins</h2>
          <p class="text-lg text-gray-600 max-w-3xl">
            Role-based dashboards give each stakeholder exactly what they need – without overwhelming them.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Parent Card -->
          <div class="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                <fa-icon [icon]="faUserFriendsIcon" class="text-blue-600 text-xl"></fa-icon>
              </div>
              <h3 class="text-xl font-semibold text-gray-900">Parents & Caregivers</h3>
            </div>
            <ul class="space-y-3 mb-6">
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Easy daily check-ins for sleep, food, mood and activities</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Visual growth charts with simple explanations</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Smart reminders for vaccines and appointments</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Age-wise tips for play, learning and emotional bonding</span>
              </li>
            </ul>
            <a routerLink="/auth/register/parent" 
               class="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700">
              Create Parent Account
              <fa-icon [icon]="faChevronRightIcon" class="text-sm"></fa-icon>
            </a>
          </div>

          <!-- Doctor Card -->
          <div class="bg-gradient-to-br from-emerald-50 to-cyan-50 p-6 rounded-xl border border-emerald-100">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                <fa-icon [icon]="faUserMdIcon" class="text-emerald-600 text-xl"></fa-icon>
              </div>
              <h3 class="text-xl font-semibold text-gray-900">Doctors & Therapists</h3>
            </div>
            <ul class="space-y-3 mb-6">
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Access longitudinal records instead of one-time snapshots</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>AI-marked risk flags for speech, motor and social delays</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Upload therapy plans and share digital prescriptions</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Monitor progress between visits with structured reports</span>
              </li>
            </ul>
            <a routerLink="/auth/register/doctor" 
               class="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700">
              Join as Doctor
              <fa-icon [icon]="faChevronRightIcon" class="text-sm"></fa-icon>
            </a>
          </div>

          <!-- Admin Card -->
          <div class="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border border-amber-100">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                <fa-icon [icon]="faUserShieldIcon" class="text-amber-600 text-xl"></fa-icon>
              </div>
              <h3 class="text-xl font-semibold text-gray-900">System Admin</h3>
            </div>
            <ul class="space-y-3 mb-6">
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Manage roles, permissions and clinic / school accounts</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Configure milestone templates and growth rules</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Monitor AI model performance and data quality</span>
              </li>
              <li class="flex items-start gap-3 text-gray-700">
                <fa-icon [icon]="faCheckCircleIcon" class="text-emerald-500 mt-1 flex-shrink-0"></fa-icon>
                <span>Secure backup and audit trails for compliance</span>
              </li>
            </ul>
            <a routerLink="/auth/register/admin" 
               class="inline-flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700">
              Go to Admin Setup
              <fa-icon [icon]="faChevronRightIcon" class="text-sm"></fa-icon>
            </a>
          </div>
        </div>
      </section>

      <!-- CTA SECTION -->
      <section class="mb-20">
        <div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-10 text-white">
          <div class="max-w-3xl">
            <h2 class="text-3xl font-bold mb-4">Start Building a Rich Development Story for Every Child</h2>
            <p class="text-lg text-indigo-100 mb-8 leading-relaxed">
              Move beyond paper files and memory-based observations. Combine AI analytics with human care to
              support early intervention and holistic child development.
            </p>
            <div class="flex flex-wrap gap-4">
              <a routerLink="/auth/register/parent"
                 class="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                <fa-icon [icon]="faChildIcon" class="text-sm"></fa-icon>
                Try NeoGrow for Parents
              </a>
              <a routerLink="/contact"
                 class="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                <fa-icon [icon]="faCommentsIcon" class="text-sm"></fa-icon>
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-6 py-12">
        <div class="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <!-- Brand Column -->
          <div class="lg:col-span-2">
            <div class="flex items-center gap-3 mb-4">
              <fa-icon [icon]="faChildIcon" class="text-indigo-400 text-xl"></fa-icon>
              <h3 class="text-xl font-bold text-white">NeoGrow</h3>
            </div>
            <p class="text-gray-400 text-sm mb-4 leading-relaxed">
              AI-powered child development tracking platform built with Angular, Node.js, Express and MongoDB.
            </p>
            <p class="text-gray-500 text-sm">
              Supporting pediatricians, therapists, schools and families with actionable insights.
            </p>
          </div>

          <!-- Product Column -->
          <div>
            <h4 class="text-white font-semibold mb-4">Product</h4>
            <div class="space-y-3">
              <a routerLink="/modules" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faCubeIcon" class="text-xs"></fa-icon>
                Modules
              </a>
              <a routerLink="/ai-engine" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faBrainIcon" class="text-xs"></fa-icon>
                AI Engine
              </a>
              <a routerLink="/dashboard" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faChartLineIcon" class="text-xs"></fa-icon>
                Dashboards
              </a>
              <a routerLink="/pricing" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faChartPieIcon" class="text-xs"></fa-icon>
                Plans
              </a>
            </div>
          </div>

          <!-- For Teams Column -->
          <div>
            <h4 class="text-white font-semibold mb-4">For Teams</h4>
            <div class="space-y-3">
              <a routerLink="/for-clinics" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faHospitalIcon" class="text-xs"></fa-icon>
                Clinics & Hospitals
              </a>
              <a routerLink="/for-schools" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faSchoolIcon" class="text-xs"></fa-icon>
                Schools & Pre-schools
              </a>
              <a routerLink="/for-therapists" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faUserNurseIcon" class="text-xs"></fa-icon>
                Therapists
              </a>
            </div>
          </div>

          <!-- Resources & Legal Column -->
          <div>
            <h4 class="text-white font-semibold mb-4">Resources</h4>
            <div class="space-y-3 mb-6">
              <a routerLink="/blog" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faBookIcon" class="text-xs"></fa-icon>
                Blog
              </a>
              <a routerLink="/case-studies" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faClipboardListIcon" class="text-xs"></fa-icon>
                Case Studies
              </a>
              <a routerLink="/help" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faInfoCircleIcon" class="text-xs"></fa-icon>
                Help Center
              </a>
            </div>
            
            <h4 class="text-white font-semibold mb-4">Legal & Policy</h4>
            <div class="space-y-3">
              <a routerLink="/privacy" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faShieldIcon" class="text-xs"></fa-icon>
                Privacy Policy
              </a>
              <a routerLink="/terms" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faFileMedicalIcon" class="text-xs"></fa-icon>
                Terms of Service
              </a>
              <a routerLink="/security" class="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <fa-icon [icon]="faLockIcon" class="text-xs"></fa-icon>
                Security
              </a>
            </div>
          </div>
        </div>

        <div class="pt-8 border-t border-gray-800 text-center">
          <p class="text-gray-500 text-sm">
            © 2024 NeoGrow – AI-Enabled Child Development Tracker. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class HomeComponent implements OnInit {
  activeLink = 'home';

  // FontAwesome icon properties
  faHomeIcon = faHome;
  faCubeIcon = faCube;
  faBrainIcon = faBrain;
  faChartLineIcon = faChartLine;
  faInfoCircleIcon = faInfoCircle;
  faUserIcon = faUser;
  faUserMdIcon = faUserMd;
  faArrowRightIcon = faArrowRight;
  faCheckCircleIcon = faCheckCircle;
  faExclamationTriangleIcon = faExclamationTriangle;
  faWeightIcon = faWeight;
  faCommentsIcon = faComments;
  faUserFriendsIcon = faUserFriends;
  faLightbulbIcon = faLightbulb;
  faCalendarCheckIcon = faCalendarCheck;
  faClipboardCheckIcon = faClipboardCheck;
  faHospitalUserIcon = faHospitalUser;
  faRobotIcon = faRobot;
  faMicroscopeIcon = faMicroscope;
  faUserShieldIcon = faUserShield;
  faUserNurseIcon = faUserNurse;
  faChildIcon = faChild;
  faHospitalIcon = faHospital;
  faSchoolIcon = faSchool;
  faBookIcon = faBook;
  faShieldIcon = faShield;
  faLockIcon = faLock;
  faChartPieIcon = faChartPie;
  faChevronRightIcon = faChevronRight;
  faFileMedicalIcon = faFileMedical;
  faClipboardListIcon = faClipboardList;

  stats = [
    { value: '10K+', label: 'Child profiles monitored' },
    { value: '92%', label: 'Milestones detected on time' },
    { value: '50+', label: 'Pediatric & therapy partners' }
  ];

  modules = [
    {
      icon: faLock,
      title: 'User Authentication & Role Management',
      desc: 'Secure onboarding for Parents, Doctors, and Admins with fine-grained access control and profile management.',
      tags: ['Security', 'Roles', 'Access']
    },
    {
      icon: faChild,
      title: 'Child Profile & Record Management',
      desc: 'Maintain rich child profiles including medical history, allergies, behavior notes, diet logs and development timeline.',
      tags: ['Profile', 'History', 'Timeline']
    },
    {
      icon: faChartLine,
      title: 'Growth Monitoring Module',
      desc: 'Track height, weight, BMI, sleep and nutrition while comparing trends against WHO growth standards.',
      tags: ['Growth', 'WHO Standards', 'Trends']
    },
    {
      icon: faClipboardCheck,
      title: 'Developmental Milestone Tracking',
      desc: 'Log physical, emotional, social and speech milestones. Automatically highlight delays against age bands.',
      tags: ['Milestones', 'Age-wise', 'Checks']
    },
    {
      icon: faBrain,
      title: 'AI Assessment & Prediction Engine',
      desc: 'Machine learning models analyze patterns to detect risk indicators and predict upcoming milestones.',
      tags: ['AI', 'Prediction', 'Risk Flags']
    },
    {
      icon: faLightbulb,
      title: 'Recommendation & Guidance Module',
      desc: 'Personalized exercises, diet tips, routines and emotional support guidance for each child\'s unique profile.',
      tags: ['Guidance', 'Personalized', 'Care Plans']
    },
    {
      icon: faBell,
      title: 'Vaccination & Appointment Reminders',
      desc: 'Never miss critical vaccines, reviews, or therapy sessions through smart notifications and calendars.',
      tags: ['Reminders', 'Vaccines', 'Appointments']
    },
    {
      icon: faChartBar,
      title: 'Progress Dashboard & Analytics',
      desc: 'Interactive graphs, milestone heatmaps, risk indicators and exports for clinical or academic reporting.',
      tags: ['Analytics', 'Reports', 'Dashboards']
    },
    {
      icon: faStethoscope,
      title: 'Doctor / Therapist Review Portal',
      desc: 'Specialized view for professionals to assess progress, annotate cases and attach therapy or treatment plans.',
      tags: ['Clinical View', 'Therapy', 'Review']
    },
    {
      icon: faUserShield,
      title: 'Admin Panel & AI Governance',
      desc: 'Control datasets, milestone templates, rule engines and AI model updates with full audit trails.',
      tags: ['Admin', 'Governance', 'Control']
    }
  ];

  ngOnInit() {
    // Component initialization
  }

  setActiveLink(link: string) {
    this.activeLink = link;
  }
}