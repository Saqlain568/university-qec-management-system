"use client";

import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import VenueForm from "./venue-form";

export default function AddVenueDialog() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogTrigger
                className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
            >
                + Add Venue
            </DialogTrigger>

            <DialogContent className="max-w-xl">

                <DialogHeader>

                    <DialogTitle className="text-2xl">
                        Add New Venue
                    </DialogTitle>

                </DialogHeader>

                <VenueForm />

            </DialogContent>

        </Dialog>
    );
}