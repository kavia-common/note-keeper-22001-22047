import { component$, Slot } from "@builder.io/qwik";
import { Header } from "~/components/header/header";
import { Sidebar } from "~/components/sidebar/sidebar";

export default component$(() => {
  return (
    <div class="flex h-screen bg-background">
      <Sidebar />
      <div class="flex flex-col flex-1">
        <Header />
        <main class="p-6 flex-1 overflow-y-auto">
          <Slot />
        </main>
      </div>
    </div>
  );
});
