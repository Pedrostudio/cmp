
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Search, MapPin, Phone, Clock, ArrowRight, CheckCircle2, XCircle,
  X, Mail, Info, Stethoscope, ShieldCheck, Calendar, Navigation, Car,
  Sparkles, ChevronDown, LocateFixed, Star, Activity
} from 'lucide-react';
import medicos1 from '../assets/v1/mapa5.png';

const heroStyles = `
  @keyframes heroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .chbi-1 { animation: heroBlurIn .65s .05s ease forwards; opacity: 0; }
  .chbi-2 { animation: heroBlurIn .65s .22s ease forwards; opacity: 0; }
  .chbi-3 { animation: heroBlurIn .65s .40s ease forwards; opacity: 0; }
  .chbi-4 { animation: heroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

interface Clinic {
  id: number;
  name: string;
  type: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  status: 'Aberto' | 'Fechado';
  img: string;
  region: string;
  description: string;
  services: string[];
  facilities: string[];
  // Novos dados para GPS Mockup
  coords: { lat: number; lng: number };
  distance: string;
  travelTime: string;
  trafficStatus: 'Rápido' | 'Lento' | 'Moderado';
}

const clinicsData: Clinic[] = [
  {
    id: 1,
    name: "Arouca",
    type: "CMP Saúde",
    address: "Av. 25 de Abril, 45, 3240-123 Arouca",
    phone: "256 940 000",
    email: "arouca@clinicascmp.pt",
    hours: "08:00 - 19:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    region: "Aveiro",
    description: "Unidade moderna situada no centro de Arouca, focada na proximidade com a população local. Dispomos de colheitas diárias e consultas de especialidade.",
    services: ["Análises Clínicas", "Cardiologia", "Medicina Geral", "Enfermagem", "Eletrocardiograma"],
    facilities: ["Parque Privativo", "Wi-Fi Gratuito", "Acesso Mobilidade Reduzida"],
    coords: { lat: 40.9321, lng: -8.2451 },
    distance: "5.4 km",
    travelTime: "12 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 2,
    name: "Arrifana",
    type: "CMP Análises",
    address: "Rua Principal, 12, 3700-001 Arrifana",
    phone: "256 810 000",
    email: "arrifana@clinicascmp.pt",
    hours: "08:00 - 13:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=800",
    region: "Santa Maria da Feira",
    description: "Posto dedicado exclusivamente a colheitas de análises clínicas e entrega de resultados, garantindo rapidez e eficiência.",
    services: ["Análises Clínicas", "Testes Covid-19", "Levantamento de Resultados"],
    facilities: ["Atendimento Prioritário"],
    coords: { lat: 40.9123, lng: -8.4900 },
    distance: "3.2 km",
    travelTime: "8 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 3,
    name: "Cedofeita",
    type: "CMP Saúde",
    address: "Largo da Igreja, 5, 4050-123 Cedofeita",
    phone: "222 000 000",
    email: "cedofeita@clinicascmp.pt",
    hours: "09:00 - 18:00",
    status: 'Fechado',
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    region: "Porto",
    description: "Clínica de referência na zona histórica, combinando a traça antiga do edifício com equipamentos de diagnóstico de última geração.",
    services: ["Ginecologia", "Pediatria", "Medicina Dentária", "Análises Clínicas"],
    facilities: ["Wi-Fi Gratuito", "Sala de Espera Kids"],
    coords: { lat: 41.1579, lng: -8.6291 },
    distance: "12 km",
    travelTime: "25 min",
    trafficStatus: 'Moderado'
  },
  {
    id: 4,
    name: "Cesar",
    type: "Posto de Colheita",
    address: "Rua das Flores, 20, Cesar",
    phone: "256 700 000",
    email: "cesar@clinicascmp.pt",
    hours: "08:00 - 12:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    region: "Oliveira de Azeméis",
    description: "Ponto de acesso rápido para análises clínicas na freguesia de Cesar.",
    services: ["Análises Clínicas"],
    facilities: ["Estacionamento Fácil"],
    coords: { lat: 40.9000, lng: -8.4500 },
    distance: "8.1 km",
    travelTime: "14 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 5,
    name: "Cortegaça",
    type: "Posto de Colheita",
    address: "Av. da Praia, 88, 3885-123 Cortegaça",
    phone: "256 750 000",
    email: "cortegaca@clinicascmp.pt",
    hours: "08:00 - 12:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    region: "Ovar",
    description: "Serviço de proximidade para colheitas de sangue e urina junto à praia.",
    services: ["Análises Clínicas", "Enfermagem"],
    facilities: ["Acesso Mobilidade Reduzida"],
    coords: { lat: 40.9429, lng: -8.6251 },
    distance: "6.5 km",
    travelTime: "10 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 6,
    name: "Estarreja",
    type: "CMP Saúde",
    address: "Rua Dr. Alberto Souto, 3860-123 Estarreja",
    phone: "234 840 000",
    email: "estarreja@clinicascmp.pt",
    hours: "08:00 - 19:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=800",
    region: "Aveiro",
    description: "Clínica multiespecialidade no centro de Estarreja com forte componente de Medicina do Trabalho e Cardiologia.",
    services: ["Medicina do Trabalho", "Cardiologia", "Psicologia", "Análises Clínicas"],
    facilities: ["Parque Privativo", "Wi-Fi"],
    coords: { lat: 40.7500, lng: -8.5600 },
    distance: "15 km",
    travelTime: "20 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 7,
    name: "Oliveira de Azeméis",
    type: "Clínica Geral",
    address: "Rua Bento Carqueja, Azeméis",
    phone: "256 600 000",
    email: "oaz@clinicascmp.pt",
    hours: "08:00 - 20:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
    region: "Oliveira de Azeméis",
    description: "Uma das maiores unidades do grupo, oferecendo um vasto leque de especialidades médicas e exames complementares de diagnóstico.",
    services: ["Oftalmologia", "Ortopedia", "Dermatologia", "Pequena Cirurgia", "Raio-X"],
    facilities: ["Cafetaria", "Parque Subterrâneo", "Wi-Fi"],
    coords: { lat: 40.8385, lng: -8.4770 },
    distance: "9.2 km",
    travelTime: "15 min",
    trafficStatus: 'Moderado'
  },
  {
    id: 8,
    name: "Ovar",
    type: "CMP Saúde",
    address: "Rua Elias Garcia, Ovar",
    phone: "256 500 000",
    email: "ovar@clinicascmp.pt",
    hours: "08:00 - 19:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
    region: "Ovar",
    description: "Localizada perto do centro da cidade, esta unidade destaca-se pelo serviço de pediatria e ginecologia/obstetrícia.",
    services: ["Pediatria", "Ginecologia", "Ecografia 4D", "Nutrição"],
    facilities: ["Fraldário", "Sala Kids"],
    coords: { lat: 40.8596, lng: -8.6253 },
    distance: "18 km",
    travelTime: "22 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 9,
    name: "São João da Madeira (Sede)",
    type: "Sede / Hospital de Dia",
    address: "Av. da Liberdade, 3700-123 S. João da Madeira",
    phone: "256 200 000",
    email: "sede@clinicascmp.pt",
    hours: "08:00 - 20:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    region: "São João da Madeira",
    description: "A unidade central do grupo CMP. Dispõe de bloco operatório de ambulatório, recobro e a mais avançada tecnologia de imagiologia.",
    services: ["Imagiologia Avançada (TAC/RM)", "Bloco Operatório", "Consultas de Todas as Especialidades", "Atendimento Permanente"],
    facilities: ["Auditório", "Cafetaria", "Estacionamento VIP", "Wi-Fi"],
    coords: { lat: 40.9006, lng: -8.4907 },
    distance: "1.2 km",
    travelTime: "4 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 10,
    name: "São Tiago de Lobão",
    type: "Posto Clínico",
    address: "Rua do Outeiro, Lobão",
    phone: "256 300 000",
    email: "lobao@clinicascmp.pt",
    hours: "09:00 - 18:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=800",
    region: "Santa Maria da Feira",
    description: "Unidade de proximidade com valências de medicina geral e familiar e enfermagem.",
    services: ["Medicina Geral", "Enfermagem", "Análises Clínicas"],
    facilities: ["Estacionamento à porta"],
    coords: { lat: 40.9702, lng: -8.4815 },
    distance: "7.8 km",
    travelTime: "13 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 11,
    name: "Válega",
    type: "Posto de Colheita",
    address: "Rua Principal, Válega",
    phone: "256 550 000",
    email: "valega@clinicascmp.pt",
    hours: "08:00 - 12:00",
    status: 'Fechado',
    img: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=800",
    region: "Ovar",
    description: "Posto de colheitas central na vila de Válega.",
    services: ["Análises Clínicas"],
    facilities: ["Acesso Fácil"],
    coords: { lat: 40.8351, lng: -8.5836 },
    distance: "21 km",
    travelTime: "25 min",
    trafficStatus: 'Lento'
  },
  {
    id: 12,
    name: "Vale de Cambra",
    type: "CMP Saúde",
    address: "Av. Camilo Castelo Branco, Vale de Cambra",
    phone: "256 400 000",
    email: "vcambra@clinicascmp.pt",
    hours: "08:00 - 19:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    region: "Vale de Cambra",
    description: "Clínica moderna com vista para o parque da cidade, oferecendo um ambiente tranquilo para os seus cuidados de saúde.",
    services: ["Fisioterapia", "Medicina Dentária", "Consultas de Especialidade"],
    facilities: ["Ginásio de Reabilitação", "Wi-Fi"],
    coords: { lat: 40.8505, lng: -8.3906 },
    distance: "14 km",
    travelTime: "20 min",
    trafficStatus: 'Moderado'
  },
  {
    id: 13,
    name: "Vila de Cucujães",
    type: "Posto de Colheita",
    address: "Largo do Mosteiro, Cucujães",
    phone: "256 800 000",
    email: "cucujaes@clinicascmp.pt",
    hours: "08:00 - 12:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=800",
    region: "Oliveira de Azeméis",
    description: "Posto satélite para apoio à população de Cucujães.",
    services: ["Análises Clínicas", "Medição Tensão Arterial"],
    facilities: [],
    coords: { lat: 40.8800, lng: -8.4800 },
    distance: "5 km",
    travelTime: "9 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 14,
    name: "CCA – Centro Clínico de Aveiro",
    type: "Parceiro",
    address: "Av. Dr. Lourenço Peixinho, Aveiro",
    phone: "234 300 000",
    email: "aveiro@clinicascmp.pt",
    hours: "08:00 - 20:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    region: "Aveiro",
    description: "Localizado na avenida principal de Aveiro, este centro parceiro oferece excelência em diversas especialidades médicas.",
    services: ["Todas as Especialidades Médicas", "Exames Complementares"],
    facilities: ["Centralidade", "Transportes Públicos"],
    coords: { lat: 40.6405, lng: -8.6538 },
    distance: "42 km",
    travelTime: "35 min",
    trafficStatus: 'Lento'
  },
  {
    id: 15,
    name: "CRA – Centro de Radiologia de Águeda",
    type: "Imagiologia",
    address: "Rua José Maria Veloso, Águeda",
    phone: "234 600 000",
    email: "agueda@clinicascmp.pt",
    hours: "09:00 - 18:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    region: "Águeda",
    description: "Centro especializado em imagiologia e radiologia, equipado com tecnologia digital.",
    services: ["Raio-X", "Ecografia", "Mamografia", "Ortopantomografia"],
    facilities: [],
    coords: { lat: 40.5750, lng: -8.4450 },
    distance: "48 km",
    travelTime: "45 min",
    trafficStatus: 'Moderado'
  },
  {
    id: 16,
    name: "Ecofeira",
    type: "Imagiologia",
    address: "Rua dos Descobrimentos, Feira",
    phone: "256 330 000",
    email: "ecofeira@clinicascmp.pt",
    hours: "08:30 - 18:30",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800",
    region: "Santa Maria da Feira",
    description: "Referência em ecografia obstétrica e diagnóstica na região da Feira.",
    services: ["Ecografia Geral", "Ecografia Obstétrica 3D/4D"],
    facilities: ["Elevador"],
    coords: { lat: 40.9250, lng: -8.5400 },
    distance: "8 km",
    travelTime: "12 min",
    trafficStatus: 'Rápido'
  },
  {
    id: 17,
    name: "Endonorte",
    type: "Instituto de Endoscopia",
    address: "Porto, Zona Industrial",
    phone: "220 900 000",
    email: "endonorte@clinicascmp.pt",
    hours: "08:00 - 18:00",
    status: 'Fechado',
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800",
    region: "Porto",
    description: "Centro altamente diferenciado em gastroenterologia e endoscopia digestiva.",
    services: ["Endoscopia", "Colonoscopia", "Gastroenterologia"],
    facilities: ["Recobro"],
    coords: { lat: 41.1650, lng: -8.6300 },
    distance: "35 km",
    travelTime: "30 min",
    trafficStatus: 'Moderado'
  },
  {
    id: 18,
    name: "First Clinics",
    type: "Parceiro",
    address: "Espinho, Rua 19",
    phone: "227 300 000",
    email: "espinho@clinicascmp.pt",
    hours: "09:00 - 20:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
    region: "Espinho",
    description: "Clínica premium em Espinho com foco em medicina estética e dentária.",
    services: ["Medicina Dentária", "Medicina Estética", "Dermatologia"],
    facilities: ["Design Moderno", "Wi-Fi"],
    coords: { lat: 41.0080, lng: -8.6400 },
    distance: "22 km",
    travelTime: "25 min",
    trafficStatus: 'Lento'
  },
  {
    id: 19,
    name: "GRA – Gabinete de Radiologia de Azeméis",
    type: "Imagiologia",
    address: "Rua Dr. António José de Almeida, Azeméis",
    phone: "256 660 000",
    email: "gra@clinicascmp.pt",
    hours: "09:00 - 18:00",
    status: 'Aberto',
    img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    region: "Oliveira de Azeméis",
    description: "Gabinete histórico de radiologia, renovado com equipamentos digitais de baixa radiação.",
    services: ["Radiologia Convencional", "Ecografia"],
    facilities: [],
    coords: { lat: 40.8420, lng: -8.4770 },
    distance: "9.3 km",
    travelTime: "16 min",
    trafficStatus: 'Rápido'
  }
];

// Função Helper para Distância (Haversine)
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI/180)
}

const ClinicsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedService, setSelectedService] = useState("");
  
  // Estado para o modal completo (Detalhes)
  const [modalClinic, setModalClinic] = useState<Clinic | null>(null);
  
  // Estado para a clínica "Ativa" no mapa (Rota/GPS)
  const [activeMapClinic, setActiveMapClinic] = useState<Clinic | null>(null);

  // Estados para Geolocalização
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Bloquear scroll do body apenas para o Modal
  useEffect(() => {
    if (modalClinic || showLocationPrompt) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [modalClinic, showLocationPrompt]);

  // Efeito para verificar permissão e pedir localização
  useEffect(() => {
    const hasAsked = sessionStorage.getItem('cmp_geo_asked');
    const hasGranted = sessionStorage.getItem('cmp_geo_granted');

    if (hasGranted === 'true') {
        // Se já deu permissão antes nesta sessão, tenta obter sem chatear
        navigator.geolocation.getCurrentPosition(
            (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            (err) => console.log("Erro silencioso geo:", err),
            { timeout: 5000 }
        );
    } else if (!hasAsked) {
        // Se nunca perguntou, mostra o modal após 2 segundos
        const timer = setTimeout(() => setShowLocationPrompt(true), 2000);
        return () => clearTimeout(timer);
    }
  }, []);

  const handleAllowLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setShowLocationPrompt(false);
          sessionStorage.setItem('cmp_geo_asked', 'true');
          sessionStorage.setItem('cmp_geo_granted', 'true');
        },
        (error) => {
          console.error("Erro ao obter localização:", error);
          setShowLocationPrompt(false);
          sessionStorage.setItem('cmp_geo_asked', 'true');
        }
      );
    } else {
       setShowLocationPrompt(false);
       sessionStorage.setItem('cmp_geo_asked', 'true');
    }
  };

  const handleDismissLocation = () => {
    setShowLocationPrompt(false);
    sessionStorage.setItem('cmp_geo_asked', 'true');
  };

  // Filtragem e Ordenação Inteligente
  const filteredClinics = useMemo(() => {
    let clinics = clinicsData.map(c => ({...c})); // Clone

    // Se temos localização, recalcula distâncias
    if (userLocation) {
        clinics = clinics.map(clinic => {
            const dist = getDistanceFromLatLonInKm(userLocation.lat, userLocation.lng, clinic.coords.lat, clinic.coords.lng);
            return {
                ...clinic,
                distance: `${dist.toFixed(1)} km`,
                travelTime: `${Math.round(dist * 1.5)} min` // Estimativa simples: 1.5 min por km (média urbano/rural)
            };
        }).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }

    return clinics.filter(clinic => {
        const matchesSearch = clinic.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRegion = selectedRegion === "" || selectedRegion === "Todas as Regiões" || clinic.region === selectedRegion;
        const matchesService = selectedService === "" || selectedService === "Todos os Serviços" || clinic.services.some(s => s.includes(selectedService));
        return matchesSearch && matchesRegion && matchesService;
    });
  }, [userLocation, searchTerm, selectedRegion, selectedService]);

  const regions = ["Todas as Regiões", ...Array.from(new Set(clinicsData.map(c => c.region))).sort()];
  const allServices = Array.from(new Set(clinicsData.flatMap(c => c.services))).sort();

  // Função para ativar a rota e fazer scroll no mobile
  const handleClinicSelect = (clinic: Clinic) => {
    setActiveMapClinic(clinic);
    
    // No mobile, scroll suave até o mapa
    if (window.innerWidth < 1024 && mapContainerRef.current) {
       mapContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen">
      
      {/* HERO */}
      <style>{heroStyles}</style>
      <section className="relative overflow-hidden pb-28 lg:pb-44" style={{background: 'radial-gradient(ellipse at 10% 0%, rgba(0,174,239,0.22) 0%, transparent 50%), radial-gradient(ellipse at 90% 0%, rgba(200,122,40,0.14) 0%, transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(0,120,200,0.12) 0%, transparent 55%), #daeef8'}}>
        <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-[#C87A28]/10 rounded-full blur-[70px] lg:blur-[90px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 pt-12 lg:pt-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

            {/* Esquerda: texto */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">

              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center text-white shrink-0">
                  <MapPin size={10} fill="currentColor" />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Rede de Proximidade</span>
              </div>

              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">As nossas clínicas</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">perto de si.</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Encontre a unidade mais próxima, consulte horários e obtenha as melhores rotas GPS em tempo real.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                  <span>Encontrar Clínica</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} />
                  <span>Ligar para nós</span>
                </button>
              </div>

              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[
                  { val: '15+', label: 'Unidades' },
                  { val: '5', label: 'Regiões' },
                  { val: '8h–20h', label: 'Atendimento' },
                ].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <div className="text-lg font-black font-poppins text-[#00AEEF]">{s.val}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direita: imagem + cards flutuantes */}
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
              <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">

                <img
                  src={medicos1}
                  alt="Equipa Clínicas CMP"
                  className="chbi-1 w-full h-auto object-contain drop-shadow-2xl"
                />

                {/* Card topo-direito — clínicas */}
                <div className="chbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">
                    15+
                  </div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Rede</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Unidades CMP</p>
                  </div>
                </div>

                {/* Card inferior-esquerdo — aberto agora */}
                <div className="chbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Aberto Agora</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#00AEEF]/10 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-[#00AEEF]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Clínica Arouca</p>
                      <p className="text-[9px] text-gray-500 font-medium">Av. 25 de Abril, 45</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                    <div className="bg-[#00AEEF] h-full w-[75%] rounded-full"></div>
                  </div>
                </div>

                <div className="chbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>

              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* BARRA DE FILTROS FLUTUANTE */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-20 mb-12">
         <div className="bg-[#00AEEF] rounded-[16px] shadow-[0_30px_60px_-15px_rgba(0,174,239,0.3)] p-3 md:p-4 flex flex-col lg:flex-row items-stretch gap-4 max-w-6xl mx-auto animate-view-entry">
            
            {/* Search */}
            <div className="relative flex-grow group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors">
                  <Search size={22} />
               </div>
               <input 
                  type="text" 
                  className="w-full pl-14 pr-4 py-4 bg-white rounded-2xl focus:outline-none text-gray-900 font-bold placeholder-gray-400 h-full min-h-[64px]" 
                  placeholder="Pesquisar clínica..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>

            {/* Region Select */}
            <div className="relative lg:w-1/4 group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] pointer-events-none transition-colors">
                  <MapPin size={22} />
               </div>
               <select 
                  className="w-full pl-14 pr-10 py-4 bg-white rounded-2xl focus:outline-none text-gray-900 font-bold appearance-none cursor-pointer h-full min-h-[64px]"
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
               >
                 {regions.map(r => <option key={r} value={r}>{r}</option>)}
               </select>
               <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>

            {/* Service Select */}
            <div className="relative lg:w-1/4 group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] pointer-events-none transition-colors">
                  <Stethoscope size={22} />
               </div>
               <select 
                  className="w-full pl-14 pr-10 py-4 bg-white rounded-2xl focus:outline-none text-gray-900 font-bold appearance-none cursor-pointer h-full min-h-[64px]"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
               >
                 <option value="">Todos os Serviços</option>
                 {allServices.slice(0, 8).map(s => <option key={s} value={s}>{s}</option>)}
               </select>
               <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>

         </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-20 pb-20">
        
        {/* Layout Grid: Mapa Sticky vs Lista Scroll */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* COLUNA ESQUERDA: Mapa e GPS (Sticky em Desktop, Topo em Mobile) */}
          <div 
            ref={mapContainerRef} 
            className="w-full lg:w-5/12 xl:w-5/12 order-1 lg:order-1 z-10 lg:sticky lg:top-[110px] lg:h-[calc(100vh-130px)]"
          >
            <div className="w-full h-[400px] lg:h-full bg-gray-200 rounded-[16px] shadow-lg overflow-hidden border-4 border-white relative group transition-all duration-500">
              
              {/* Iframe Mapa Dinâmico - Muda o SRC com base na clínica ativa para mostrar o PIN */}
              <iframe 
                key={activeMapClinic ? activeMapClinic.id : 'default'}
                className="w-full h-full object-cover filter grayscale-[0.2] contrast-[1.1] opacity-90 group-hover:grayscale-0 transition-all duration-700" 
                src={activeMapClinic 
                  ? `https://maps.google.com/maps?q=${activeMapClinic.coords.lat},${activeMapClinic.coords.lng}&hl=pt&z=15&output=embed`
                  : (userLocation 
                      ? `https://maps.google.com/maps?q=${userLocation.lat},${userLocation.lng}&hl=pt&z=12&output=embed` 
                      : "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d96706.50013548559!2d-8.629105299999999!3d40.640505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2spt!4v1625581234567!5m2!1sen!2spt")
                }
                loading="lazy"
                title="Mapa de Clínicas"
              ></iframe>

              {/* Overlay GPS Card (Quando uma clínica é selecionada) */}
              {activeMapClinic ? (
                <div className="absolute bottom-6 left-6 right-6 bg-white rounded-3xl shadow-2xl p-5 animate-view-entry border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#00AEEF]">
                          <Car size={24} />
                       </div>
                       <div>
                          <h3 className="font-bold text-gray-900 leading-tight">Rota para {activeMapClinic.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                             <span className="text-lg font-black text-gray-800">{activeMapClinic.travelTime}</span>
                             <span className="text-sm text-gray-400">({activeMapClinic.distance})</span>
                          </div>
                       </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${activeMapClinic.trafficStatus === 'Rápido' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                       {activeMapClinic.trafficStatus}
                    </div>
                  </div>

                  <div className="flex gap-2">
                     <a 
                       href={`https://www.google.com/maps/dir/?api=1&destination=${activeMapClinic.coords.lat},${activeMapClinic.coords.lng}`}
                       target="_blank" 
                       rel="noreferrer"
                       className="flex-1 bg-[#00AEEF] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#0090c5] transition-colors shadow-lg shadow-blue-200"
                     >
                       <Navigation size={16} /> Iniciar
                     </a>
                     
                     <a 
                       href={`https://waze.com/ul?ll=${activeMapClinic.coords.lat},${activeMapClinic.coords.lng}&navigate=yes`}
                       target="_blank" 
                       rel="noreferrer"
                       className="w-12 h-12 flex items-center justify-center bg-gray-100 text-gray-600 rounded-xl hover:bg-white hover:text-[#33CCFF] hover:shadow-md transition-all border border-transparent hover:border-gray-100"
                       title="Waze"
                     >
                        <Car size={20} />
                     </a>
                     
                     <a 
                       href={`http://maps.apple.com/?daddr=${activeMapClinic.coords.lat},${activeMapClinic.coords.lng}`}
                       target="_blank" 
                       rel="noreferrer"
                       className="w-12 h-12 flex items-center justify-center bg-gray-100 text-gray-600 rounded-xl hover:bg-white hover:text-black hover:shadow-md transition-all border border-transparent hover:border-gray-100"
                       title="Apple Maps"
                     >
                        <MapPin size={20} />
                     </a>
                     
                     <button 
                        onClick={(e) => { e.stopPropagation(); setActiveMapClinic(null); }}
                        className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                     >
                        <X size={20} />
                     </button>
                  </div>
                </div>
              ) : (
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-4 animate-fade-in">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${userLocation ? 'bg-green-100 text-green-600' : 'bg-[#00AEEF]/10 text-[#00AEEF] animate-pulse'}`}>
                     {userLocation ? <CheckCircle2 size={20} /> : <MapPin size={20} />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{userLocation ? "Localização Ativa" : "Selecione uma clínica"}</h3>
                    <p className="text-xs text-gray-500">{userLocation ? "A mostrar unidades mais próximas." : "Toque na lista para ver rotas GPS."}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* COLUNA DIREITA: Lista Scrollable */}
          <div className="w-full lg:w-7/12 xl:w-7/12 order-2 lg:order-2 flex flex-col">
            <div className="flex items-center justify-between mb-6 px-2">
               <h2 className="text-xl font-bold text-gray-900 font-poppins flex items-center gap-2">
                 <span className="w-2 h-6 bg-[#00AEEF] rounded-full"></span>
                 {userLocation ? "Mais Próximas de Si" : "Resultados"}
               </h2>
               <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide">
                 {filteredClinics.length} Unidades
               </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 pb-8">
              {filteredClinics.map((clinic) => (
                <div 
                  key={clinic.id} 
                  onClick={() => handleClinicSelect(clinic)}
                  className={`bg-white rounded-[12px] p-5 shadow-sm border transition-all duration-300 group cursor-pointer flex flex-col hover:-translate-y-1 hover:shadow-xl ${activeMapClinic?.id === clinic.id ? 'border-[#00AEEF] ring-2 ring-[#00AEEF]/20' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className="h-32 rounded-2xl overflow-hidden mb-4 relative bg-gray-100">
                    <img 
                      src={clinic.img} 
                      alt={clinic.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm backdrop-blur-md ${clinic.status === 'Aberto' ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
                      {clinic.status === 'Aberto' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                      {clinic.status}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-start mb-2">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-[#00AEEF] transition-colors font-poppins">{clinic.name}</h3>
                        <p className="text-[10px] font-bold text-[#00AEEF] uppercase tracking-wider">{clinic.type}</p>
                     </div>
                     {activeMapClinic?.id === clinic.id && (
                        <div className="w-6 h-6 bg-[#00AEEF] rounded-full flex items-center justify-center text-white animate-fade-in">
                           <Navigation size={12} />
                        </div>
                     )}
                  </div>
                  
                  <div className="space-y-2 mb-5 flex-grow">
                    <div className="flex items-start gap-2.5">
                       <MapPin className="text-gray-300 shrink-0 mt-0.5" size={14} />
                       <span className="text-xs text-gray-500 font-medium leading-snug">{clinic.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                       <Clock className="text-gray-300 shrink-0" size={14} />
                       <span className="text-xs text-gray-500 font-medium">{clinic.hours}</span>
                    </div>
                    {userLocation && (
                        <div className="flex items-center gap-2.5 text-xs font-bold text-[#00AEEF] pt-2">
                           <Car size={14} />
                           <span>~{clinic.travelTime} de viagem</span>
                        </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <button 
                       onClick={(e) => { e.stopPropagation(); handleClinicSelect(clinic); }}
                       className={`py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${activeMapClinic?.id === clinic.id ? 'bg-gray-100 text-gray-800' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                    >
                       <Navigation size={14} /> Rota
                    </button>
                    <button 
                       onClick={(e) => { e.stopPropagation(); setModalClinic(clinic); }}
                       className="py-2.5 rounded-xl border border-[#00AEEF]/20 text-[#00AEEF] font-bold text-xs hover:bg-[#00AEEF] hover:text-white transition-all flex items-center justify-center gap-1.5"
                    >
                       Detalhes <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* MODAL DETALHADO DA CLÍNICA */}
      {modalClinic && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-8 pointer-events-auto overflow-hidden">
          <div 
            className="fixed inset-0 bg-gray-950/85 backdrop-blur-xl animate-fade-in cursor-zoom-out" 
            onClick={() => setModalClinic(null)}
          ></div>
          
          <div className="relative w-full max-w-[900px] max-h-[90vh] bg-white rounded-[12px] lg:rounded-[20px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col lg:flex-row z-[100] animate-view-entry border border-white/10">
            <button 
              onClick={() => setModalClinic(null)}
              className="absolute top-4 right-4 z-[140] w-9 h-9 bg-black/20 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-white hover:text-red-50 shadow-lg transition-all active:scale-90"
            >
              <X size={18} />
            </button>

            <div className="w-full lg:w-[35%] bg-[#00AEEF] relative flex flex-col shrink-0 min-h-[200px]">
              <div className="h-full relative overflow-hidden group">
                <img 
                  src={modalClinic.img} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[4s]" 
                  alt={modalClinic.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00AEEF] via-[#00AEEF]/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10">
                   <h2 className="text-2xl font-bold font-poppins mb-1">{modalClinic.name}</h2>
                   <p className="text-cyan-100 font-bold uppercase tracking-widest text-xs mb-4">{modalClinic.type}</p>
                   <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide backdrop-blur-sm shadow-sm ${modalClinic.status === 'Aberto' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                      {modalClinic.status === 'Aberto' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {modalClinic.status}
                   </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-[65%] flex flex-col bg-white overflow-y-auto custom-scrollbar relative">
              <div className="p-8 lg:p-10 space-y-10">
                <section>
                   <div className="flex items-center gap-2 mb-4">
                     <Info size={18} className="text-[#00AEEF]" />
                     <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Sobre a Unidade</h3>
                   </div>
                   <p className="text-gray-600 leading-relaxed mb-8">{modalClinic.description}</p>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
                         <MapPin size={20} className="text-[#00AEEF] shrink-0 mt-0.5" />
                         <div>
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Morada</p>
                            <p className="text-sm text-gray-800 font-medium leading-snug">{modalClinic.address}</p>
                         </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
                         <Clock size={20} className="text-[#00AEEF] shrink-0 mt-0.5" />
                         <div>
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Horário</p>
                            <p className="text-sm text-gray-800 font-medium leading-snug">{modalClinic.hours}</p>
                         </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
                         <Phone size={20} className="text-[#00AEEF] shrink-0 mt-0.5" />
                         <div>
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Telefone</p>
                            <p className="text-sm text-gray-800 font-medium leading-snug">{modalClinic.phone}</p>
                         </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
                         <Mail size={20} className="text-[#00AEEF] shrink-0 mt-0.5" />
                         <div>
                            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Email</p>
                            <p className="text-sm text-gray-800 font-medium leading-snug">{modalClinic.email}</p>
                         </div>
                      </div>
                   </div>
                </section>

                <section>
                   <div className="flex items-center gap-2 mb-4 border-t border-gray-100 pt-8">
                     <Stethoscope size={18} className="text-[#00AEEF]" />
                     <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Serviços Disponíveis</h3>
                   </div>
                   <div className="flex flex-wrap gap-2">
                      {modalClinic.services.map((service, idx) => (
                        <span key={idx} className="px-4 py-2 bg-blue-50 text-[#00AEEF] rounded-xl text-sm font-bold hover:bg-[#00AEEF] hover:text-white transition-colors cursor-default">
                           {service}
                        </span>
                      ))}
                   </div>
                </section>

                {modalClinic.facilities.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-4 border-t border-gray-100 pt-8">
                      <ShieldCheck size={18} className="text-[#00AEEF]" />
                      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Comodidades</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                       {modalClinic.facilities.map((fac, idx) => (
                         <div key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                            <CheckCircle2 size={14} className="text-green-500" />
                            {fac}
                         </div>
                       ))}
                    </div>
                  </section>
                )}

                <div className="pt-8 mt-auto sticky bottom-0 bg-white pb-2">
                   <button className="w-full py-4 bg-[#00AEEF] hover:bg-[#0090c5] text-white rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 group active:scale-95">
                      <Calendar size={20} />
                      <span>Agendar Nesta Clínica</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>

              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL DE PEDIDO DE LOCALIZAÇÃO */}
      {showLocationPrompt && createPortal(
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 px-6 pointer-events-none">
           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity pointer-events-auto" onClick={handleDismissLocation}></div>
           <div className="bg-white rounded-[16px] p-8 shadow-2xl w-full max-w-md relative z-10 pointer-events-auto animate-fade-in-up border border-gray-100 text-center">
              <div className="w-16 h-16 bg-blue-50 text-[#00AEEF] rounded-2xl flex items-center justify-center mx-auto mb-6">
                 <LocateFixed size={32} />
              </div>
              <h3 className="text-2xl font-black font-poppins text-gray-900 mb-3">
                 Encontre a clínica mais próxima
              </h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                 Permita o acesso à sua localização para vermos que unidades estão perto de si e calcularmos o tempo de viagem.
              </p>
              <div className="flex flex-col gap-3">
                 <button 
                    onClick={handleAllowLocation}
                    className="w-full bg-[#00AEEF] hover:bg-[#0090c5] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg shadow-blue-200 transition-all active:scale-95"
                 >
                    Permitir Localização
                 </button>
                 <button 
                    onClick={handleDismissLocation}
                    className="w-full bg-white hover:bg-gray-50 text-gray-400 py-3 rounded-xl font-bold text-sm transition-colors"
                 >
                    Agora não
                 </button>
              </div>
           </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default ClinicsView;
