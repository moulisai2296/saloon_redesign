import { menu } from "@/lib/services";
import { MenuEditor } from "@/components/admin/MenuEditor";

// The editor mutates a local copy; the committed data/services.json is the seed.
export default function AdminPage() {
  return <MenuEditor initial={menu} />;
}
