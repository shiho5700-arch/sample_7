function init() {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d"); // 描画コンテキスト取得

        const width = canvas.width;
        const height = canvas.height;

        const flagWidth = 220;
        const flagHeight = 140;

        const leftX = width * 0.2 - flagWidth / 2;
        const rightX = width * 0.7 - flagWidth / 2;

        const startY = height / 2 - flagHeight / 2;

        //フランス国旗
        const stripeWidth = flagWidth / 3;

        ctx.fillStyle = "#0055A4";
        ctx.fillRect(leftX, startY, stripeWidth, flagHeight);

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(leftX + stripeWidth, startY, stripeWidth, flagHeight);

        ctx.fillStyle = "#EF4135";
        ctx.fillRect(leftX + stripeWidth * 2, startY, stripeWidth, flagHeight);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.strokeRect(leftX, startY, flagWidth, flagHeight);

        //モルディブ国旗
        ctx.fillStyle = "#D21034";
        ctx.fillRect(rightX, startY, flagWidth, flagHeight);

        const margin = 20;
        ctx.fillStyle = "#007E3A";
        ctx.fillRect(
          rightX + margin,
          startY + margin,
          flagWidth - margin * 2,
          flagHeight - margin * 2
        );

        const centerX = rightX + flagWidth / 2;
        const centerY = startY + flagHeight / 2;
        const radius = 40;

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#007E3A";
        ctx.beginPath();
        ctx.arc(centerX + 15, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

          }