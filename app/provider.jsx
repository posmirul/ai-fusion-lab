import React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

function provider({ children, ...props }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      {...props}
    >
      <div>{children}</div>
    </NextThemesProvider>
  );
}

export default provider;
