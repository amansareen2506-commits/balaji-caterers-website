"use client";

// Hugeicons-backed icon set. Same names/props the app already used, so imports swap in place.
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Activity01Icon,
  Add01Icon,
  Album02Icon,
  AlertCircleIcon,
  ArrowDown01Icon,
  ArrowDown02Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUp01Icon,
  ArrowUp02Icon,
  ArrowUpDownIcon,
  ArrowUpRight01Icon,
  Award01Icon,
  BalanceScaleIcon,
  BarChartIcon,
  BookOpen01Icon,
  Briefcase01Icon,
  Building02Icon,
  Building03Icon,
  CalculatorIcon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  ChartUpIcon,
  CheckmarkCircle02Icon,
  CheckmarkSquare02Icon,
  Clock01Icon,
  Coins01Icon,
  CookieIcon,
  Copy01Icon,
  DashboardSquare01Icon,
  DatabaseIcon,
  Delete02Icon,
  DollarCircleIcon,
  Download01Icon,
  Facebook01Icon,
  File01Icon,
  File02Icon,
  FilterIcon,
  FloppyDiskIcon,
  FolderLibraryIcon,
  FolderOpenIcon,
  FolderRemoveIcon,
  HandshakeIcon,
  HashtagIcon,
  HelpCircleIcon,
  Home01Icon,
  Image01Icon,
  InformationCircleIcon,
  InstagramIcon,
  Key01Icon,
  Layers01Icon,
  LeftToRightListNumberIcon,
  LinkSquare02Icon,
  Linkedin01Icon,
  Loading03Icon,
  Location01Icon,
  LockIcon,
  Logout01Icon,
  Mail01Icon,
  MaximizeScreenIcon,
  Megaphone01Icon,
  Menu01Icon,
  Message01Icon,
  Message02Icon,
  Mic01Icon,
  Moon02Icon,
  Mosque01Icon,
  MusicNote01Icon,
  MusicNote02Icon,
  Navigation03Icon,
  NewTwitterIcon,
  PencilEdit01Icon,
  PencilEdit02Icon,
  PlayIcon,
  QuoteDownIcon,
  RefreshIcon,
  Restaurant01Icon,
  Restaurant02Icon,
  RotateLeft01Icon,
  Search01Icon,
  SecurityCheckIcon,
  SentIcon,
  Settings02Icon,
  Share08Icon,
  Shield01Icon,
  ShieldEnergyIcon,
  SlidersHorizontalIcon,
  SmileIcon,
  SnowIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  Sun03Icon,
  Tag01Icon,
  Tick02Icon,
  ToggleOffIcon,
  ToggleOnIcon,
  Upload01Icon,
  UserAdd01Icon,
  UserCheck01Icon,
  UserGroupIcon,
  UserIcon,
  Video01Icon,
  ViewIcon,
  ViewOffIcon,
  YoutubeIcon,
  ZoomInAreaIcon,
} from "@hugeicons/core-free-icons";

import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & { size?: number | string; strokeWidth?: number; absoluteStrokeWidth?: boolean };

type Def = Parameters<typeof HugeiconsIcon>[0]["icon"];

const make = (icon: Def, name: string) => {
  const C = ({ size, strokeWidth = 1.5, className, absoluteStrokeWidth: _a, ...rest }: IconProps) => (
    <HugeiconsIcon icon={icon} size={size as number | undefined} strokeWidth={strokeWidth} className={className} color="currentColor" aria-hidden="true" {...(rest as object)} />
  );
  C.displayName = name;
  return C;
};

export const Activity = make(Activity01Icon, "Activity");
export const AlertCircle = make(AlertCircleIcon, "AlertCircle");
export const ArrowDown = make(ArrowDown02Icon, "ArrowDown");
export const ArrowLeft = make(ArrowLeft02Icon, "ArrowLeft");
export const ArrowRight = make(ArrowRight02Icon, "ArrowRight");
export const ArrowUp = make(ArrowUp02Icon, "ArrowUp");
export const ArrowUpDown = make(ArrowUpDownIcon, "ArrowUpDown");
export const ArrowUpRight = make(ArrowUpRight01Icon, "ArrowUpRight");
export const Award = make(Award01Icon, "Award");
export const BarChart = make(BarChartIcon, "BarChart");
export const BarChart2 = make(BarChartIcon, "BarChart2");
export const BarChart3 = make(BarChartIcon, "BarChart3");
export const BookOpen = make(BookOpen01Icon, "BookOpen");
export const Briefcase = make(Briefcase01Icon, "Briefcase");
export const Building = make(Building03Icon, "Building");
export const Building2 = make(Building02Icon, "Building2");
export const Calculator = make(CalculatorIcon, "Calculator");
export const Calendar = make(Calendar03Icon, "Calendar");
export const CalendarDays = make(Calendar03Icon, "CalendarDays");
export const Check = make(Tick02Icon, "Check");
export const CheckCircle = make(CheckmarkCircle02Icon, "CheckCircle");
export const CheckCircle2 = make(CheckmarkCircle02Icon, "CheckCircle2");
export const CheckSquare = make(CheckmarkSquare02Icon, "CheckSquare");
export const ChevronDown = make(ArrowDown01Icon, "ChevronDown");
export const ChevronLeft = make(ArrowLeft01Icon, "ChevronLeft");
export const ChevronRight = make(ArrowRight01Icon, "ChevronRight");
export const ChevronUp = make(ArrowUp01Icon, "ChevronUp");
export const Clock = make(Clock01Icon, "Clock");
export const Coins = make(Coins01Icon, "Coins");
export const Cookie = make(CookieIcon, "Cookie");
export const Copy = make(Copy01Icon, "Copy");
export const Database = make(DatabaseIcon, "Database");
export const DollarSign = make(DollarCircleIcon, "DollarSign");
export const Download = make(Download01Icon, "Download");
export const Edit2 = make(PencilEdit01Icon, "Edit2");
export const Edit3 = make(PencilEdit02Icon, "Edit3");
export const ExternalLink = make(LinkSquare02Icon, "ExternalLink");
export const Eye = make(ViewIcon, "Eye");
export const EyeOff = make(ViewOffIcon, "EyeOff");
export const Facebook = make(Facebook01Icon, "Facebook");
export const FileQuestion = make(File01Icon, "FileQuestion");
export const FileText = make(File02Icon, "FileText");
export const Film = make(Video01Icon, "Film");
export const Filter = make(FilterIcon, "Filter");
export const FolderKanban = make(FolderLibraryIcon, "FolderKanban");
export const FolderOpen = make(FolderOpenIcon, "FolderOpen");
export const FolderX = make(FolderRemoveIcon, "FolderX");
export const Hash = make(HashtagIcon, "Hash");
export const HeartHandshake = make(HandshakeIcon, "HeartHandshake");
export const HelpCircle = make(HelpCircleIcon, "HelpCircle");
export const Home = make(Home01Icon, "Home");
export const ImageIcon = make(Image01Icon, "ImageIcon");
export const Images = make(Album02Icon, "Images");
export const Info = make(InformationCircleIcon, "Info");
export const Instagram = make(InstagramIcon, "Instagram");
export const Key = make(Key01Icon, "Key");
export const Landmark = make(Mosque01Icon, "Landmark");
export const Layers = make(Layers01Icon, "Layers");
export const LayoutDashboard = make(DashboardSquare01Icon, "LayoutDashboard");
export const Linkedin = make(Linkedin01Icon, "Linkedin");
export const ListOrdered = make(LeftToRightListNumberIcon, "ListOrdered");
export const Loader2 = make(Loading03Icon, "Loader2");
export const Lock = make(LockIcon, "Lock");
export const LogOut = make(Logout01Icon, "LogOut");
export const Mail = make(Mail01Icon, "Mail");
export const MapPin = make(Location01Icon, "MapPin");
export const Maximize2 = make(MaximizeScreenIcon, "Maximize2");
export const Megaphone = make(Megaphone01Icon, "Megaphone");
export const Menu = make(Menu01Icon, "Menu");
export const MessageCircle = make(Message01Icon, "MessageCircle");
export const MessageSquare = make(Message02Icon, "MessageSquare");
export const Mic = make(Mic01Icon, "Mic");
export const Moon = make(Moon02Icon, "Moon");
export const Music = make(MusicNote01Icon, "Music");
export const Music4 = make(MusicNote02Icon, "Music4");
export const Navigation = make(Navigation03Icon, "Navigation");
export const Phone = make(Call02Icon, "Phone");
export const Play = make(PlayIcon, "Play");
export const Plus = make(Add01Icon, "Plus");
export const Quote = make(QuoteDownIcon, "Quote");
export const RefreshCw = make(RefreshIcon, "RefreshCw");
export const RotateCcw = make(RotateLeft01Icon, "RotateCcw");
export const Save = make(FloppyDiskIcon, "Save");
export const Scale = make(BalanceScaleIcon, "Scale");
export const Search = make(Search01Icon, "Search");
export const Send = make(SentIcon, "Send");
export const Settings = make(Settings02Icon, "Settings");
export const Share2 = make(Share08Icon, "Share2");
export const Shield = make(Shield01Icon, "Shield");
export const ShieldAlert = make(ShieldEnergyIcon, "ShieldAlert");
export const ShieldCheck = make(SecurityCheckIcon, "ShieldCheck");
export const SlidersHorizontal = make(SlidersHorizontalIcon, "SlidersHorizontal");
export const Smile = make(SmileIcon, "Smile");
export const Snowflake = make(SnowIcon, "Snowflake");
export const Sparkles = make(SparklesIcon, "Sparkles");
export const Square = make(SquareIcon, "Square");
export const Star = ({ className = "", ...rest }: IconProps) => {
  // Solid star: CSS fill beats the icon's fill="none" attribute.
  const C = make(StarIcon, "Star");
  return <C {...rest} className={`[&_path]:fill-current ${className}`} />;
};
export const Sun = make(Sun03Icon, "Sun");
export const Tag = make(Tag01Icon, "Tag");
export const ToggleLeft = make(ToggleOffIcon, "ToggleLeft");
export const ToggleRight = make(ToggleOnIcon, "ToggleRight");
export const Trash2 = make(Delete02Icon, "Trash2");
export const TrendingUp = make(ChartUpIcon, "TrendingUp");
export const Twitter = make(NewTwitterIcon, "Twitter");
export const Upload = make(Upload01Icon, "Upload");
export const User = make(UserIcon, "User");
export const UserCheck = make(UserCheck01Icon, "UserCheck");
export const UserPlus = make(UserAdd01Icon, "UserPlus");
export const Users = make(UserGroupIcon, "Users");
export const Utensils = make(Restaurant02Icon, "Utensils");
export const UtensilsCrossed = make(Restaurant01Icon, "UtensilsCrossed");
export const Video = make(Video01Icon, "Video");
export const X = make(Cancel01Icon, "X");
export const XCircle = make(CancelCircleIcon, "XCircle");
export const Youtube = make(YoutubeIcon, "Youtube");
export const ZoomIn = make(ZoomInAreaIcon, "ZoomIn");
export const MenuIcon = Menu;
export type LucideIcon = (props: IconProps) => JSX.Element;
export const Image = ImageIcon;

// Picks a glyph for a service by title keyword (DB icons are emojis, which the UI no longer shows).
export function ServiceGlyph({ title, className }: { title: string; className?: string }) {
  const s = title.toLowerCase();
  const I = /wedding/.test(s) ? HeartHandshake
    : /birthday/.test(s) ? Smile
    : /puja|kirtan/.test(s) ? Landmark
    : /floral|decor/.test(s) ? Sparkles
    : /sound|dj|light/.test(s) ? Music
    : /corporate/.test(s) ? Briefcase
    : /manage|anchor/.test(s) ? CalendarDays
    : /cater|menu|stall|gathering|cooler|mattress/.test(s) ? Utensils
    : Star;
  return <I className={className} />;
}
