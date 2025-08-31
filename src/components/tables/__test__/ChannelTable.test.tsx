import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import ChannelTable from "../ChannelTable";

const mockData = {
  data: {
    reportMetrics: {
      columns: [
        { label: "Channel", options: { sort: false } },
        { label: "Clicks", options: { sort: true } },
        { label: "Impressions", options: { sort: true } },
        { label: "Conversions", options: { sort: true } },
        { label: "Avg Time", options: { sort: true } },
      ],
      rows: [
        ["Facebook", 100, 200, 5, 125],
        ["Google", 50, 120, 2, 75],
      ],
    },
  },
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

describe("ChannelTable Component", () => {
  it("renders table after fetch", async () => {
    render(<ChannelTable />);

    await waitFor(() =>
      expect(screen.getByText(/Default Channel/i)).toBeInTheDocument()
    );

    expect(screen.getByText("Facebook")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("200")).toBeInTheDocument();
  });

  it("allows selecting a channel from dropdown", async () => {
    render(<ChannelTable />);

    await waitFor(() =>
      expect(screen.getByText("Default Channel")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText("Default Channel"));

    fireEvent.click(screen.getByText("Facebook"));

    expect(screen.getByText("Facebook")).toBeInTheDocument();

    expect(screen.queryByText("Google")).not.toBeInTheDocument();
  });

  it("sorts column when header clicked", async () => {
    render(<ChannelTable />);

    await waitFor(() =>
      expect(screen.getByText("Default Channel")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText("Clicks"));

    const firstRow = screen.getAllByRole("row")[1];
    expect(firstRow).toHaveTextContent("Google");
  });
});
