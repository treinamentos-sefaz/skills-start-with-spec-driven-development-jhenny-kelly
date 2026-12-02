import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
    ],
    temperature_2m_max: [30, 31, 29, 28, 27, 26, 25],
    temperature_2m_min: [20, 19, 18, 17, 16, 15, 14],
    weather_code: [0, 3, 51, 61, 63, 80, 95],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByLabelText("Clima atual para São Paulo");
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1-CA5.3: apresenta sete dias com máxima, mínima e condição WMO", () => {
    render(<WeatherCard data={weather} />);

    const forecast = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = within(forecast).getAllByRole("listitem");
    expect(days).toHaveLength(7);

    expect(days[0]).toHaveTextContent("30°C / 20°C");
    expect(days[0]).toHaveTextContent("Céu limpo");
    expect(
      within(days[0]).getByRole("img", { name: "Céu limpo" }),
    ).toBeInTheDocument();

    expect(days[2]).toHaveTextContent("29°C / 18°C");
    expect(days[2]).toHaveTextContent("Chuvisco leve");

    expect(days[6]).toHaveTextContent("25°C / 14°C");
    expect(days[6]).toHaveTextContent("Tempestade");
    expect(
      within(days[6]).getByRole("img", { name: "Tempestade" }),
    ).toBeInTheDocument();
  });
});
