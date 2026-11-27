import { adminPagesCopy as uiCopy } from "../../../../../content/copy/admin-pages.ts";
import { ProfileForm } from "@/features/profiles/components/profile-form"; export default function NewProfilePage() { return <div><h1 className="mb-8 text-3xl font-bold">{uiCopy.profilesNewPage.heading}</h1><ProfileForm mode="create"/></div>; }
