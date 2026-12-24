/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.24.
 * To relinquish ownership and restore this file to its original content, run the following command:
 *
 * $ npx keycloakify own --path "login/components/Template/Template.tsx" --revert
 */

import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import "../../arffornia.css";
import { FactoryLine } from "./FactoryLine";
import { TemplateContent } from "./TemplateContent";
import { TemplateTopBar } from "./TemplateTopBar";
import { useInitializeTemplate } from "./useInitializeTemplate";

export type TemplateProps = {
    displayInfo?: boolean;
    displayMessage?: boolean;
    displayRequiredFields?: boolean;
    headerNode: ReactNode;
    socialProvidersNode?: ReactNode;
    infoNode?: ReactNode;
    documentTitle?: string;
    bodyClassName?: string;
    children: ReactNode;
};

export function Template(props: TemplateProps) {
    const { documentTitle, bodyClassName } = props;

    const { kcContext } = useKcContext();
    const { msg, msgStr } = useI18n();
    const { kcClsx } = useKcClsx();

    useEffect(() => {
        document.title =
            documentTitle ??
            msgStr("loginTitle", kcContext.realm.displayName || kcContext.realm.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useSetClassName({
        qualifiedName: "html",
        className: kcClsx("kcHtmlClass")
    });

    useSetClassName({
        qualifiedName: "body",
        className: bodyClassName ?? kcClsx("kcBodyClass")
    });

    useInitializeTemplate();
    // useApplyThemePreset is not called: it would override the --arf-* palette with the shadcn presets.

    return (
        <div className="arf-page">
            <TemplateTopBar />
            <FactoryLine />
            <main className="arf-main">
                <TemplateContent {...props} />
                <p className="arf-welcome">{msg("welcomeMessage")}</p>
            </main>
        </div>
    );
}
