const now = parseInt((new URL(import.meta.url)).searchParams.get('t'), 10) || Date.now();
const { TemplateOverlay, TemplateOverlayHandler } = await import(`./template-overlay.js?t=${now}`);

class TotalResult extends TemplateOverlay {
    constructor() {
        super({types: ["players-totalresult"]});
    }

    sortTeamTotalRank(changeinfo = []) {
        const teams = [...this.teams.values()];
        teams.sort((a, b) => {
            const a_v = parseInt(a.dataset.teamTotalRank, 10);
            const b_v = parseInt(b.dataset.teamTotalRank, 10);
            if (a_v > b_v) return 1;
            if (a_v < b_v) return -1;
            return 0;
        });
        const root = this.root.shadowRoot.querySelector('.teams');
        for (const team of teams) {
            const rank = parseInt(team.dataset.teamTotalRank, 10) - 1;
            if (root.children[rank] != team) {
                root.insertBefore(team, root.children[rank]);
            }
        }
    }
}

export function initOverlay(params = {}) {
    params.overlays = {
        "totalresult": new TotalResult()
    }
    const overlay = new TemplateOverlayHandler(params);
    console.log(overlay);
}
