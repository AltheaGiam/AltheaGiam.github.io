<script lang="ts">
  import "../app.css";
  import "$lib/tokens.css";

  let { children } = $props();
</script>

<main>
  {@render children()}
</main>
