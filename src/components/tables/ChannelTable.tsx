import { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  MdCloudDownload,
  MdOutlineSearch,
  MdFilterList,
  MdKeyboardArrowDown,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md";
import { CgMenuGridR } from "react-icons/cg";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import type { ReportMetricColumn, ReportMetricRows } from "@/types/Charts.type";

export default function ChannelTable() {
  const [columns, setColumns] = useState<ReportMetricColumn[]>([]);
  const [rows, setRows] = useState<ReportMetricRows>([]);
  const [selectedChannel, setSelectedChannel] =
    useState<string>("Default Channel");
  const [filteredRows, setFilteredRows] = useState<ReportMetricRows>([]);
  const [sortConfig, setSortConfig] = useState<{
    index: number;
    direction: "asc" | "desc";
  } | null>({ index: 1, direction: "desc" });

  useEffect(() => {
    fetch("/Traffic_acquisition.json")
      .then((res) => res.json())
      .then((json) => {
        const reportMetrics = json.data.reportMetrics;
        setColumns(reportMetrics.columns);
        setRows(reportMetrics.rows);
        setFilteredRows(reportMetrics.rows);
      })
      .catch((err) => {
        console.error("Failed to load JSON:", err);
        throw err;
      });
  }, []);

  const handleChannelSelect = (channel: string | number) => {
    const channelStr = String(channel);
    setSelectedChannel(channelStr);
    if (channelStr === "Default Channel") {
      setFilteredRows(rows);
    } else {
      setFilteredRows(rows.filter((row) => String(row[0]) === channelStr));
    }
    setSortConfig(null);
  };

  const handleSort = (index: number) => {
    if (!columns[index].options.sort) return;
    setSortConfig((prev) => {
      if (prev?.index === index) {
        return { index, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { index, direction: "asc" };
    });
  };

  const sortedRows = sortConfig
    ? [...filteredRows].sort((a, b) => {
        const valA = a[sortConfig.index];
        const valB = b[sortConfig.index];

        const numA = typeof valA === "number" ? valA : Number(valA);
        const numB = typeof valB === "number" ? valB : Number(valB);

        if (!isNaN(numA) && !isNaN(numB)) {
          return sortConfig.direction === "asc" ? numA - numB : numB - numA;
        }

        return sortConfig.direction === "asc"
          ? String(valA).localeCompare(String(valB))
          : String(valB).localeCompare(String(valA));
      })
    : filteredRows;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins} mins, ${secs} secs`;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end items-center">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="default" title="Filter">
              <MdFilterList className="w-4 h-4" />
              <span className="font-medium">Filter</span>
            </Button>
          </div>
          <div className="flex items-center">
            <Button variant="ghost" size="icon">
              <MdOutlineSearch className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <MdCloudDownload className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <CgMenuGridR className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <Table>
        <TableHeader className="bg-gray-200 h-16">
          <TableRow className="text-xs font-medium">
            <TableHead className="px-2 w-1/5">
              <DropdownMenu>
                <DropdownMenuTrigger className="w-1/2 flex items-center justify-center cursor-pointer h-6 bg-white rounded-full text-xs font-medium text-gray-400">
                  {selectedChannel}
                  <MdKeyboardArrowDown className="w-4 h-4 ml-1 " />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="start"
                  className="w-full max-w-xs overflow-auto"
                >
                  <DropdownMenuItem
                    key="default"
                    onClick={() => handleChannelSelect("Default Channel")}
                    className="truncate"
                  >
                    Default Channel
                  </DropdownMenuItem>
                  {rows.map((row, i) => (
                    <DropdownMenuItem
                      key={i}
                      onClick={() => handleChannelSelect(row[0])}
                      className="truncate"
                    >
                      {row[0]}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </TableHead>

            {columns.slice(1).map((col, i) => (
              <TableHead
                key={i}
                className="px-2 max-w-[70px] relative truncate text-center cursor-pointer"
                title={col.label}
                onClick={() => handleSort(i + 1)}
              >
                {col.label.length > 10
                  ? col.label.substring(0, 10) + "..."
                  : col.label}
                {sortConfig?.index === i + 1 && (
                  <span className="ml-1 absolute mt-0.5">
                    {sortConfig.direction === "asc" ? (
                      <MdArrowUpward className="w-3 h-3" />
                    ) : (
                      <MdArrowDownward className="w-3 h-3" />
                    )}
                  </span>
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {sortedRows.map((row, i) => (
            <TableRow key={i} className="text-xs ">
              {row.map((cell, j) => (
                <TableCell
                  key={j}
                  className={`font-medium text-center ${
                    j === 0 && "text-left"
                  }`}
                >
                  {j === 4 ? formatTime(Number(cell)) : cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-end gap-8 items-center text-sm text-muted-foreground">
        <span className="flex items-center">
          Jump to Page:
          <Input
            type="number"
            min={1}
            max={rows.length}
            defaultValue={1}
            className="mx-2 w-16 border-none shadow-none"
          />
        </span>
        <span className="flex items-center justify-center">
          {`1–${sortedRows.length} of ${sortedRows.length}`}
          <IoIosArrowBack className="w-4 h-4 ml-2 cursor-pointer" />
          <IoIosArrowForward className="w-4 h-4 ml-2 cursor-pointer" />
        </span>
      </div>
    </div>
  );
}
