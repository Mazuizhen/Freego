export type BirthFormData = {
  name: string;
  email: string;
  address: string;
  date: string;
  time: string;
  place: string;
  latitude: string;
  longitude: string;
  timezone: string;
};

export type ReportResponse = {
  chartSvgPath: string;
  core: {
    sun: string;
    moon: string;
    rising: string;
  };
  freeLayer: {
    risingAnalysis: string;
    sunMoonSummary: string;
    currentOverview: string;
  };
  paidLayer: {
    houses: string;
    aspects: string;
    forecast: string;
  };
  geocoded: {
    latitude: number;
    longitude: number;
  };
};
