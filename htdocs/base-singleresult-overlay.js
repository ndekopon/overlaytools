const now = parseInt((new URL(import.meta.url)).searchParams.get('t'), 10) || Date.now();
const { TemplateOverlay, TemplateOverlayHandler } = await import(`./template-overlay.js?t=${now}`);


class SingleResult extends TemplateOverlay {
    constructor() {
        super({types: ["players-singleresult"]});
    }

    sortTeamSingleResultPlacement() {
        const teams = [...this.teams.values()];
        console.log(teams);
        teams.sort((a, b) => {
            const a_v = parseInt(a.dataset.teamSingleLastRank, 10);
            const b_v = parseInt(b.dataset.teamSingleLastRank, 10);
            if (a_v > b_v) return 1;
            if (a_v < b_v) return -1;
            return 0;
        });
        const root = this.root.shadowRoot.querySelector('.teams');
        for (const team of teams) {
            const rank = parseInt(team.dataset.teamSingleLastRank, 10) - 1;
            if (root.children[rank] != team) {
                root.insertBefore(team, root.children[rank]);
            }
        }
    }
}

export function initOverlay(params = {}) {
    params.overlays = {
        "singleresult": new SingleResult()
    }
    const overlay = new TemplateOverlayHandler(params);
    console.log(overlay);
}
