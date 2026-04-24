import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  Package, 
  LogOut, 
  Bell, 
  User, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  ArrowUpRight, 
  ArrowDownRight, 
  MoreVertical, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  ArrowLeft, 
  Save, 
  X, 
  Info, 
  IndianRupee,
  Layers,
  XCircle,
  Hash,
  Image,
  Camera,
  Upload
} from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(
      LucideAngularModule.pick({ 
        LayoutDashboard, 
        Package, 
        LogOut, 
        Bell, 
        User, 
        Lock, 
        Mail, 
        Eye, 
        EyeOff, 
        TrendingUp, 
        AlertTriangle, 
        CheckCircle, 
        ArrowUpRight, 
        ArrowDownRight, 
        MoreVertical, 
        Plus, 
        Search, 
        Filter, 
        Download, 
        MoreHorizontal, 
        ChevronLeft, 
        ChevronRight, 
        ArrowUpDown, 
        ArrowLeft, 
        Save, 
        X,
        XCircle,
        Info, 
        IndianRupee, 
        Layers, 
        Hash,
        Image,
        Camera,
        Upload
      })
    )
  ]
};
