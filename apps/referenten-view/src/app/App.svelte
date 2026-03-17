<script lang="ts">
  import { CreateVortragPage } from "../pages/create-vortrag";
  import { UpdateVortragPage } from "../pages/update-vortrag";

  let currentPage = $state<"create" | "update">("create");
</script>

{#if currentPage === "create"}
  <CreateVortragPage />
{:else if currentPage === "update"}
  <UpdateVortragPage />
{/if}