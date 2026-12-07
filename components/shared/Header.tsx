"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import NavBar from "./NavBar";
import MobileNav from "./MobileNav";

const Header = () => {
    // Clerk is read on the client only. A server-side auth() read (Clerk's
    // SignedIn/SignedOut) forces Clerk's middleware onto every public page,
    // which is what served strangers and link unfurlers a 401 interstitial
    // instead of the page. Here the server always renders the Login button and
    // the signed-in controls appear once Clerk has loaded in the browser.
    const { isLoaded, isSignedIn } = useUser();
    const signedIn = isLoaded && Boolean(isSignedIn);

    return (
        <header className="w-full border-b">
            <div className="wrapper flex items-center justify-between">
                <Link href="/" className="w-36">
                    <Image
                        src="/assets/images/logo.svg"
                        width={128}
                        height={38}
                        alt="eventlyLogog"
                    />
                </Link>

                {signedIn && (
                    <nav className="md:flex-between hidden w-full max-w-xs">
                        <NavBar />
                    </nav>
                )}

                <div className="flex w-32 justify-end gap-3">
                    {signedIn ? (
                        <>
                            <UserButton afterSignOutUrl="/" />
                            <MobileNav />
                        </>
                    ) : (
                        <Button asChild className="rounded-full" size='lg'>
                            <Link href='/sign-in'>
                                Login
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
