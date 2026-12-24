/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.24.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/components/Template/TemplateTopBar.tsx" --revert
 */

import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/login/components/ui/ThemeToggle";
import { redirectUrlOrigin } from "@/login/shared/redirectUrlOrigin";
import { FiHome } from "react-icons/fi";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import craftingTable from "../../assets/da/crafting-table.png";
import { Languages } from "../ui/Langauges";

export function TemplateTopBar() {
    const { kcContext } = useKcContext();
    const { enabledLanguages, msgStr } = useI18n();

    return (
        <header className="arf-topbar">
            <span className="arf-brand">
                <img src={craftingTable} alt="" />
                Arffornia
            </span>

            <div className="arf-topbar__actions">
                <Button type="button" variant="outline" size="icon" asChild>
                    <a
                        href={kcContext.client?.baseUrl ?? redirectUrlOrigin}
                        aria-label={msgStr("homeLabel")}
                    >
                        <FiHome />
                    </a>
                </Button>

                {kcContext.darkMode !== false && <ModeToggle />}

                {enabledLanguages.length > 1 && <Languages />}
            </div>
        </header>
    );
}
