"use client";

import { useState } from "react";
import axios from "axios";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle } from "lucide-react";

// Zod schema
const bookingSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Email must be valid"),
    phone: z.string().min(10, "Phone must be at least 10 characters"),
    checkInDate: z.string().refine((date) => new Date(date) >= new Date(), {
      message: "Check-in date cannot be in the past",
    }),
    checkOutDate: z.string(),
    guests: z.string().refine((val) => {
      const n = parseInt(val, 10);
      return Number.isInteger(n) && n >= 1;
    }, "Guests must be an integer greater than 0"),
    roomType: z.enum(["single", "double", "suite", "deluxe"], {
      message: "Room type is required",
    }),
  })
  .refine((data) => new Date(data.checkOutDate) > new Date(data.checkInDate), {
    message: "Check-out date must be after check-in date",
    path: ["checkOutDate"],
  });

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  onSuccess?: () => void;
}

export default function BookingForm({ onSuccess }: BookingFormProps) {
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsLoading(true);
    setGeneralError("");
    setSuccessMessage("");

    try {
      // Transform data to match backend
      const payload = {
        ...data,
        guests: Number(data.guests),
        roomType:
          data.roomType.charAt(0).toUpperCase() + data.roomType.slice(1),
        checkInDate: data.checkInDate,
        checkOutDate: data.checkOutDate,
      };

      const response = await axios.post(
        "http://localhost:4000/bookings",
        payload
      );

      console.log("Booking response:", response.data);

      setSuccessMessage(
        "Booking Confirmed! Your reservation has been received."
      );
      reset();
      setTimeout(() => onSuccess?.(), 1000);
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        console.error("Axios error response:", error.response?.data);
        setGeneralError(
          error.response?.data?.message ||
            "An error occurred. Please try again."
        );
      } else {
        setGeneralError("An error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* General Error */}
      {generalError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{generalError}</AlertDescription>
        </Alert>
      )}

      {/* Success Message */}
      {successMessage && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            {successMessage}
          </AlertDescription>
        </Alert>
      )}

      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="John Doe"
          disabled={isLoading}
          {...register("name")}
          className={errors.name ? "border-red-500" : ""}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="john@example.com"
          disabled={isLoading}
          {...register("email")}
          className={errors.email ? "border-red-500" : ""}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          disabled={isLoading}
          {...register("phone")}
          className={errors.phone ? "border-red-500" : ""}
        />
        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      {/* Check-in Date */}
      <div className="space-y-2">
        <Label htmlFor="checkInDate">Check-in Date</Label>
        <Input
          id="checkInDate"
          type="date"
          disabled={isLoading}
          {...register("checkInDate")}
          className={errors.checkInDate ? "border-red-500" : ""}
        />
        {errors.checkInDate && (
          <p className="text-sm text-red-500">{errors.checkInDate.message}</p>
        )}
      </div>

      {/* Check-out Date */}
      <div className="space-y-2">
        <Label htmlFor="checkOutDate">Check-out Date</Label>
        <Input
          id="checkOutDate"
          type="date"
          disabled={isLoading}
          {...register("checkOutDate")}
          className={errors.checkOutDate ? "border-red-500" : ""}
        />
        {errors.checkOutDate && (
          <p className="text-sm text-red-500">{errors.checkOutDate.message}</p>
        )}
      </div>

      {/* Guests */}
      <div className="space-y-2">
        <Label htmlFor="guests">Number of Guests</Label>
        <Input
          id="guests"
          type="number"
          placeholder="1"
          min="1"
          disabled={isLoading}
          {...register("guests")}
          className={errors.guests ? "border-red-500" : ""}
        />
        {errors.guests && (
          <p className="text-sm text-red-500">{errors.guests.message}</p>
        )}
      </div>

      {/* Room Type */}
      <div className="space-y-2">
        <Label htmlFor="roomType">Room Type</Label>
        <select
          id="roomType"
          disabled={isLoading}
          {...register("roomType")}
          className={`w-full px-3 py-2 border rounded-md bg-background text-foreground ${
            errors.roomType ? "border-red-500" : "border-input"
          }`}
        >
          <option value="">Select a room type</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
          <option value="deluxe">Deluxe</option>
        </select>
        {errors.roomType && (
          <p className="text-sm text-red-500">{errors.roomType.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Submitting..." : "Submit Booking"}
      </Button>
    </form>
  );
}
