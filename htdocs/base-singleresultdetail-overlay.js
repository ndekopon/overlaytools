const now = parseInt((new URL(import.meta.url)).searchParams.get('t'), 10) || Date.now();
const { TemplateOverlay, TemplateOverlayHandler } = await import(`./template-overlay.js?t=${now}`);


class SingleResultDetail extends TemplateOverlay {
    constructor() {
        super({types: ["players-singleresult"]});
    }

    sortTeamSingleResultPlacement() {
        const teams = [...this.teams.values()];
        teams.sort((a, b) => {
            const a_v = parseInt(a.dataset.teamSingleLastPlacement, 10);
            const b_v = parseInt(b.dataset.teamSingleLastPlacement, 10);
            if (a_v > b_v) return 1;
            if (a_v < b_v) return -1;
            return 0;
        });
        const root = this.root.shadowRoot.querySelector('.teams');
        for (const team of teams) {
            const rank = parseInt(team.dataset.teamSingleLastPlacement, 10) - 1;
            if (root.children[rank] != team) {
                root.insertBefore(team, root.children[rank]);
            }
        }
    }

    setTeamParam(teamid, paramname, paramvalue, dataset = false) {
        super.setTeamParam(teamid, paramname, paramvalue, dataset);
        if (paramname == 'team-name') {
            const team = this.teams.get(teamid);
            if (!team) return;
            const canvas = team.querySelector('canvas.team-name');
            if (!canvas) return;
            this.#drawTextCanvas(paramvalue, canvas);
        }
    }

    setTeamPlayerParam(teamid, playerid, paramname, paramvalue, dataset = false) {
        super.setTeamPlayerParam(teamid, playerid, paramname, paramvalue, dataset);
        if (paramname == 'teamplayer-name') {
            const team = this.teamplayers.get(teamid);
            if (!team) return;
            const player = team.get(playerid);
            if (!player) return;
            const canvas = player.querySelector('canvas.teamplayer-name');
            if (!canvas) return;
            this.#drawTextCanvas(paramvalue, canvas);
        }
    }

    #drawTextCanvas(name, canvas) {
        const ctx = canvas.getContext('2d');
        const canvasstyle = window.getComputedStyle(canvas);
        if (canvas.width != canvas.clientWidth) canvas.width = canvas.clientWidth;
        if (canvas.height != canvas.clientHeight) canvas.height = canvas.clientHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 背景色で塗る
        ctx.fillStyle = canvasstyle.backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // テキストの描画
        ctx.fillStyle = canvasstyle.color;
        ctx.font = canvasstyle.font;
        ctx.textBaseline = 'middle';
        ctx.textAlign = "left";
        const paddingleftstr = canvasstyle.getPropertyValue('--padding-left');
        const paddingleft = parseInt(paddingleftstr, 10) || 0;
        const paddingrightstr = canvasstyle.getPropertyValue('--padding-right');
        const paddingright = parseInt(paddingrightstr, 10) || 0;
        ctx.fillText(name, paddingleft, canvas.height / 2, canvas.width - paddingleft - paddingright);
    }
}

export function initOverlay(params = {}) {
    params.overlays = {
        "singleresultdetail": new SingleResultDetail()
    }
    const overlay = new TemplateOverlayHandler(params);
    console.log(overlay);
}
