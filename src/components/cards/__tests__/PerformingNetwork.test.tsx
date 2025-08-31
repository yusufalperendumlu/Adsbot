import { render, screen, waitFor } from "@testing-library/react";
import PerformingNetwork from "../PerformingNetwork";

const mockData = {
  status: { success: true },
  data: [
    {
      networkMetrics: {
        facebook: { clicks: 100, impressions: 200, conversions: 5 },
        google: { clicks: 50, impressions: 120, conversions: 2 },
      },
    },
  ],
};

declare const global: any;

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockData),
    } as Response)
  ) as jest.Mock;
});

afterEach(() => {
  jest.resetAllMocks();
});

describe("PerformingNetwork Component", () => {
  it("renders loading state initially", () => {
    render(<PerformingNetwork />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("renders network summary and PerformingNetworkArea components after fetch", async () => {
    render(<PerformingNetwork />);

    await waitFor(() =>
      expect(
        screen.getByText(
          /Summary of how your ads are performing on these networks/i
        )
      ).toBeInTheDocument()
    );

    expect(screen.getByText(/Facebook/i)).toBeInTheDocument();
    expect(screen.getByText(/Google/i)).toBeInTheDocument();

    expect(screen.getAllByText(/Clicks|Impressions|Conversions/i).length).toBe(
      3
    );
  });

  it("calls fetch API once", async () => {
    render(<PerformingNetwork />);
    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    expect(global.fetch).toHaveBeenCalledWith("/performing_networks.json");
  });
});
