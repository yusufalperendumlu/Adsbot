import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import AdsOverview from "../AdsOverview";

const mockAdsData = {
  data: {
    data: [
      {
        adName: "Test Ad 1",
        impressions: 12345,
        spend: 678,
        dateStart: new Date().toISOString(),
      },
      {
        adName: "Old Ad",
        impressions: 222,
        spend: 111,
        dateStart: new Date("2020-01-01").toISOString(),
      },
    ],
  },
};

beforeAll(() => {
  // @ts-ignore
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockAdsData),
    })
  );
});

afterAll(() => {
  jest.restoreAllMocks();
});

describe("AdsOverview Component", () => {
  it("renders Ads Overview title", () => {
    render(<AdsOverview />);
    expect(screen.getByText("Ads Overview")).toBeInTheDocument();
  });

  it("fetches and displays ads data", async () => {
    render(<AdsOverview />);

    await waitFor(() => {
      expect(screen.getByText("Test Ad 1")).toBeInTheDocument();
    });

    expect(screen.getByText(/Impressions:/i)).toBeInTheDocument();
    expect(screen.getByText(/Spend:/i)).toBeInTheDocument();
  });

  it("filters ads by time range (Yesterday, Last 7 days, etc.)", async () => {
    render(<AdsOverview />);

    await waitFor(() => {
      expect(screen.getByText("Test Ad 1")).toBeInTheDocument();
    });

    expect(screen.getByText("Last 30 days")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Last 30 days"));
    fireEvent.click(screen.getByText("Yesterday"));

    expect(screen.getByText("Yesterday")).toBeInTheDocument();
  });
});
