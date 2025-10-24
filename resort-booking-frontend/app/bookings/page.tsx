"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";

interface Booking {
  _id: string;
  name: string;
  email: string;
  phone: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  roomType: string;
  createdAt: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get<Booking[]>("http://localhost:4000/bookings");
        setBookings(response.data);
      } catch (err: any) {
        console.error("Error fetching bookings:", err);
        setError(
          err.response?.data?.message || "Failed to fetch bookings. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const calculateNights = (checkIn: string, checkOut: string) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return nights;
  };

  return (
    <main className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Bookings</h1>
            <p className="text-muted-foreground">Manage and view all hotel bookings</p>
          </div>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>

        {/* Loading / Error */}
        {loading && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">Loading bookings...</p>
          </Card>
        )}
        {error && (
          <Card className="p-12 text-center border border-red-300 bg-red-50">
            <p className="text-red-600">{error}</p>
          </Card>
        )}

        {/* Bookings Table */}
        {!loading && !error && bookings.length > 0 && (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Guest Name</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">Phone</TableHead>
                    <TableHead className="font-semibold">Check-in</TableHead>
                    <TableHead className="font-semibold">Check-out</TableHead>
                    <TableHead className="font-semibold text-center">Nights</TableHead>
                    <TableHead className="font-semibold text-center">Guests</TableHead>
                    <TableHead className="font-semibold">Room Type</TableHead>
                    <TableHead className="font-semibold">Booked On</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow
                      key={booking._id}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      <TableCell className="font-medium text-foreground">
                        {booking.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{booking.email}</TableCell>
                      <TableCell className="text-muted-foreground">{booking.phone}</TableCell>
                      <TableCell className="text-foreground">
                        {formatDate(booking.checkInDate)}
                      </TableCell>
                      <TableCell className="text-foreground">
                        {formatDate(booking.checkOutDate)}
                      </TableCell>
                      <TableCell className="text-center font-medium text-foreground">
                        {calculateNights(booking.checkInDate, booking.checkOutDate)}
                      </TableCell>
                      <TableCell className="text-center text-foreground">{booking.guests}</TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                          {booking.roomType}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDate(booking.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}

        {/* Empty State */}
        {!loading && !error && bookings.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No bookings found</p>
            <Button>Create First Booking</Button>
          </Card>
        )}
      </div>
    </main>
  );
}
