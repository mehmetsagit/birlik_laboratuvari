
// Birlik Laboratuvari - ana oyun akisi ve giris animasyonlari.

const DEG_TO_RAD = Math.PI / 180;
const BACKGROUND_MUSIC_VOLUME = 0.5;
const DUCKED_BACKGROUND_MUSIC_VOLUME = 0.18;

const LAMP_COLORS = [
	[0.16, 1.00, 0.28],	// yesil
	[1.00, 0.18, 0.70],	// pembe
	[0.08, 0.82, 1.00],	// mavi
	[1.00, 0.43, 0.04],	// turuncu
	[1.00, 0.34, 0.08],	// turuncu
	[0.62, 0.22, 1.00]	// mor
];

// Makine gorselindeki 14 gri lambanin, 773x737 kaynak PNG uzerindeki
// gercek merkezleri. Halka tam bir elips olmadigi icin tek bir yari-cap
// hesabi alt tarafta lambalari kaydiriyordu.
const MACHINE_LAMP_POSITIONS = [
	[407, 23],
	[522, 50],
	[608, 127],
	[655, 235],
	[655, 349],
	[608, 450],
	[522, 523],
	[401, 557],
	[279, 523],
	[194, 450],
	[143, 349],
	[142, 235],
	[194, 127],
	[292, 50]
];

const OYUN1_CARD_TARGETS = {
	0: { area: "sinifta", sourceX: 535, sourceY: 205 },
	1: { area: "okulda", sourceX: 386, sourceY: 420 },
	2: { area: "ailede", sourceX: 250, sourceY: 205 }
};

const OYUN2_UNBALANCED_FRAMES = [1, 2, 0, 3, 0, 2, 1];
const OYUN2_CARD_PAN_Y_OFFSET = -52;
const OYUN2_CARD_OPTION_SIZE = 420;
const OYUN2_CARD_PLACED_SIZE = 155;
const OYUN2_EMPTY_PAN_POSITIONS = {
	0: { x: 526, y: 263, width: 629, height: 446, baseCenterX: 315.5, baseBottomY: 446 },
	1: { x: 544, y: 222, width: 646, height: 446, baseCenterX: 319.5, baseBottomY: 446 },
	2: { x: 543, y: 242, width: 645, height: 444, baseCenterX: 321.5, baseBottomY: 444 },
	3: { x: 542, y: 284, width: 644, height: 446, baseCenterX: 318.5, baseBottomY: 445 }
};

const OYUN5_PIECE_OFFSETS = {
	// SAYGI parcasi layoutta 391x279 boyutunda. Birakma aninda yeniden
	// buyutmeden, sag ve ust dis kenarlari yapbozla ayni hizada kalacak sekilde yerlestir.
	1: { x: 391, y: 0, width: 391, height: 279 },
	2: { x: 178, y: 157, width: 428, height: 305 },
	3: { x: 0, y: 0, width: 459, height: 282 },
	4: { x: 1, y: 221, width: 393, height: 308 },
	5: { x: 389, y: 221, width: 394, height: 308 }
};

let rotatingGears = [];
let lampTime = 0;
let oyun1LampTime = 0;
let oyun1LampStep = 0;
let infoPanel = null;
let infoCloseButton = null;
let backgroundInstances = [];
let backgroundOriginalOpacities = new Map();
let infoOpen = false;
let infoClosing = false;
let oyun1CardStarts = new Map();
let oyun1PlacedCards = new Set();
let oyun1Drag = null;
let oyun1DisappearingCards = [];
let oyun1ReturningCards = [];
let oyun1ReturningCardIds = new Set();
let oyun1SuccessMessage = null;
let oyun1WrongMessage = null;
let oyun1WrongMessageTime = 0;
let oyun1WrongCloseButton = null;
let oyun1NextButton = null;
let oyun1CorrectLight = null;
let oyun1WrongLight = null;
let oyun1MachineLightEffect = null;
let oyun1SuccessShown = false;
let oyun1DragEnabled = false;
let oyun1NextEnabled = false;
let oyun1InstructionSource = null;
let oyun1InstructionToken = 0;
let oyun1InstructionIsDucking = false;
let oyun1SuccessAudioSource = null;
let oyun1SuccessAudioToken = 0;
let oyun1SuccessAudioIsDucking = false;
let oyun1ResultBackgroundInstances = [];
let oyun1ResultOriginalOpacities = new Map();
let oyun2Scale = null;
let oyun2ScaleTransform = null;
let oyun2ScaleFrameTime = 0;
let oyun2ScaleFrameIndex = 0;
let oyun2Balanced = false;
let oyun2CardStarts = new Map();
let oyun2Drag = null;
let oyun2ReturningCards = [];
let oyun2ReturningCardIds = new Set();
let oyun2WrongCardInPan = null;
let oyun2CorrectCardInPan = null;
let oyun2SuccessMessage = null;
let oyun2WrongMessage = null;
let oyun2NextButton = null;
let oyun2CloseButton = null;
let oyun2SuccessShown = false;
let oyun2DragEnabled = false;
let oyun2NextEnabled = false;
let oyun2ResultBackgroundInstances = [];
let oyun2ResultOriginalOpacities = new Map();
let oyun3Lock = null;
let oyun3CardStarts = new Map();
let oyun3Drag = null;
let oyun3ReturningCards = [];
let oyun3ReturningCardIds = new Set();
let oyun3WrongCardInTarget = null;
let oyun3CorrectCardInTarget = null;
let oyun3SuccessMessage = null;
let oyun3WrongMessage = null;
let oyun3NextButton = null;
let oyun3CloseButton = null;
let oyun3SuccessShown = false;
let oyun3DragEnabled = false;
let oyun3NextEnabled = false;
let oyun3BackgroundDimmed = false;
let oyun3ResultBackgroundInstances = [];
let oyun3ResultOriginalOpacities = new Map();
let oyun4TargetGear = null;
let oyun4CardStarts = new Map();
let oyun4Drag = null;
let oyun4ReturningCards = [];
let oyun4ReturningCardIds = new Set();
let oyun4WrongCardInTarget = null;
let oyun4CorrectCardInTarget = null;
let oyun4SuccessMessage = null;
let oyun4WrongMessage = null;
let oyun4NextButton = null;
let oyun4CloseButton = null;
let oyun4SuccessShown = false;
let oyun4DragEnabled = false;
let oyun4NextEnabled = false;
let oyun4BackgroundDimmed = false;
let oyun4ResultBackgroundInstances = [];
let oyun4ResultOriginalOpacities = new Map();
let oyun5Board = null;
let oyun5PieceStarts = new Map();
let oyun5PlacedPieces = new Set();
let oyun5Drag = null;
let oyun5ReturningPieces = [];
let oyun5ReturningPieceIds = new Set();
let oyun5WrongPiece = null;
let oyun5SuccessMessage = null;
let oyun5WrongMessage = null;
let oyun5NextButton = null;
let oyun5CloseButton = null;
let oyun5SuccessShown = false;
let oyun5DragEnabled = false;
let oyun5NextEnabled = false;
let oyun5ResultBackgroundInstances = [];
let oyun5ResultOriginalOpacities = new Map();
let menuButton = null;
let homeButton = null;
let soundButton = null;
let menuOpen = false;
let hoveredInstance = null;
let hoveredBaseWidth = 0;
let hoveredBaseHeight = 0;
let hoverProgress = 0;
let hoverGlowInstance = null;
const hoverGlowInstances = new WeakSet();
let isProjectAudioMuted = false;
let portraitWarningVisible = false;
let backgroundMusicElement = null;
let backgroundMusicSource = null;
let backgroundMusicGain = null;
let backgroundMusicLoadPromise = null;
let backgroundMusicToken = 0;
let foregroundAudioPlaybackCount = 0;
const foregroundAudioBuffers = new Map();
const foregroundAudioLoadPromises = new Map();
const answerFeedbackSources = new Set();
let answerFeedbackToken = 0;
let girisInstructionSource = null;
let girisInstructionToken = 0;
let girisInstructionIsDucking = false;
let girisIntroductionCompleted = false;
let gameInstructionSource = null;
let gameInstructionToken = 0;
let gameInstructionIsDucking = false;
let gameSuccessAudioSource = null;
let gameSuccessAudioToken = 0;
let gameSuccessAudioIsDucking = false;
let oyun6RestartEnabled = false;

runOnStartup(async runtime =>
{
	runtime.addEventListener("beforeprojectstart", () => onBeforeProjectStart(runtime));
});

async function onBeforeProjectStart(runtime)
{
	initializeMobileControls(runtime);
	runtime.addEventListener("afteranylayoutstart", event => onLayoutStart(runtime, event.layout));
	runtime.addEventListener("pointerdown", event => onPointerDown(runtime, event));
	runtime.addEventListener("pointermove", event => onPointerMove(runtime, event));
	runtime.addEventListener("pointerup", event => onPointerUp(runtime, event));
	runtime.addEventListener("pointercancel", event => onPointerCancel(runtime, event));
	runtime.addEventListener("tick", () => tick(runtime));
	if (runtime.canvas?.addEventListener)
		runtime.canvas.addEventListener("pointerleave", () => clearHover(runtime));
}

function initializeMobileControls(runtime)
{
	const doc = globalThis.document;
	if (!doc)
		return;

	const style = doc.createElement("style");
	style.textContent = `
		html, body { overscroll-behavior: none; }
		canvas { touch-action: none; user-select: none; -webkit-user-select: none; }
		#rotate-device-warning {
			position: fixed; inset: 0; z-index: 2147483647;
			display: none; align-items: center; justify-content: center;
			flex-direction: column; gap: 20px; padding: 28px; box-sizing: border-box;
			background: #211238; color: white; text-align: center;
			font: 600 22px/1.5 system-ui, sans-serif; touch-action: none;
		}
	`;
	doc.head.appendChild(style);
	const warning = doc.createElement("div");
	warning.id = "rotate-device-warning";
	warning.lang = "tr";
	warning.setAttribute("role", "alert");
	const icon = doc.createElement("div");
	icon.textContent = "↻";
	icon.style.fontSize = "80px";
	icon.setAttribute("aria-hidden", "true");
	const message = doc.createElement("div");
	message.textContent = "Oynamak için cihazınızı yan çevirin.";
	warning.append(icon, message);
	doc.body.appendChild(warning);

	const updateOrientation = () =>
	{
		const touchDevice = (globalThis.navigator?.maxTouchPoints ?? 0) > 0
			|| globalThis.matchMedia("(pointer: coarse)").matches;
		const portrait = touchDevice && globalThis.innerHeight > globalThis.innerWidth;
		if (portrait && !portraitWarningVisible)
		{
			for (const drag of [oyun1Drag, oyun2Drag, oyun3Drag, oyun4Drag, oyun5Drag])
				if (drag)
					onPointerCancel(runtime, { pointerId: drag.pointerId });
		}
		portraitWarningVisible = portrait;
		warning.style.display = portrait ? "flex" : "none";
	};
	globalThis.addEventListener("resize", updateOrientation);
	globalThis.addEventListener("orientationchange", updateOrientation);
	globalThis.visualViewport?.addEventListener("resize", updateOrientation);
	updateOrientation();

	// Mobil tarayicilarda ses ilk gercek dokunusta etkinlestirilir.
	doc.addEventListener("pointerdown", () => tryResumeBackgroundMusic(runtime), { capture: true });
	doc.addEventListener("touchend", () => tryResumeBackgroundMusic(runtime), { passive: true });
	doc.addEventListener("pointerdown", event =>
	{
		if (portraitWarningVisible || event.target?.tagName !== "CANVAS")
			return;
		try { event.target.setPointerCapture(event.pointerId); } catch (error) {}
	}, { capture: true });
}

async function onLayoutStart(runtime, layout)
{
	stopGirisInstruction();
	stopOyun1Audios();
	stopGameAudios();
	stopAnswerFeedbackAudios();
	rotatingGears = [];
	lampTime = 0;
	oyun1LampTime = 0;
	oyun1LampStep = 0;
	infoPanel = null;
	infoCloseButton = null;
	backgroundInstances = [];
	backgroundOriginalOpacities = new Map();
	infoOpen = false;
	infoClosing = false;
	oyun1CardStarts = new Map();
	oyun1PlacedCards = new Set();
	oyun1Drag = null;
	oyun1DisappearingCards = [];
	oyun1ReturningCards = [];
	oyun1ReturningCardIds = new Set();
	oyun1SuccessMessage = null;
	oyun1WrongMessage = null;
	oyun1WrongMessageTime = 0;
	oyun1WrongCloseButton = null;
	oyun1NextButton = null;
	oyun1CorrectLight = null;
	oyun1WrongLight = null;
	oyun1MachineLightEffect = null;
	oyun1SuccessShown = false;
	oyun1DragEnabled = false;
	oyun1NextEnabled = false;
	oyun1ResultBackgroundInstances = [];
	oyun1ResultOriginalOpacities = new Map();
	oyun2Scale = null;
	oyun2ScaleTransform = null;
	oyun2ScaleFrameTime = 0;
	oyun2ScaleFrameIndex = 0;
	oyun2Balanced = false;
	oyun2CardStarts = new Map();
	oyun2Drag = null;
	oyun2ReturningCards = [];
	oyun2ReturningCardIds = new Set();
	oyun2WrongCardInPan = null;
	oyun2CorrectCardInPan = null;
	oyun2SuccessMessage = null;
	oyun2WrongMessage = null;
	oyun2NextButton = null;
	oyun2CloseButton = null;
	oyun2SuccessShown = false;
	oyun2DragEnabled = false;
	oyun2NextEnabled = false;
	oyun2ResultBackgroundInstances = [];
	oyun2ResultOriginalOpacities = new Map();
	oyun3Lock = null;
	oyun3CardStarts = new Map();
	oyun3Drag = null;
	oyun3ReturningCards = [];
	oyun3ReturningCardIds = new Set();
	oyun3WrongCardInTarget = null;
	oyun3CorrectCardInTarget = null;
	oyun3SuccessMessage = null;
	oyun3WrongMessage = null;
	oyun3NextButton = null;
	oyun3CloseButton = null;
	oyun3SuccessShown = false;
	oyun3DragEnabled = false;
	oyun3NextEnabled = false;
	oyun3BackgroundDimmed = false;
	oyun3ResultBackgroundInstances = [];
	oyun3ResultOriginalOpacities = new Map();
	oyun4TargetGear = null;
	oyun4CardStarts = new Map();
	oyun4Drag = null;
	oyun4ReturningCards = [];
	oyun4ReturningCardIds = new Set();
	oyun4WrongCardInTarget = null;
	oyun4CorrectCardInTarget = null;
	oyun4SuccessMessage = null;
	oyun4WrongMessage = null;
	oyun4NextButton = null;
	oyun4CloseButton = null;
	oyun4SuccessShown = false;
	oyun4DragEnabled = false;
	oyun4NextEnabled = false;
	oyun4BackgroundDimmed = false;
	oyun4ResultBackgroundInstances = [];
	oyun4ResultOriginalOpacities = new Map();
	oyun5Board = null;
	oyun5PieceStarts = new Map();
	oyun5PlacedPieces = new Set();
	oyun5Drag = null;
	oyun5ReturningPieces = [];
	oyun5ReturningPieceIds = new Set();
	oyun5WrongPiece = null;
	oyun5SuccessMessage = null;
	oyun5WrongMessage = null;
	oyun5NextButton = null;
	oyun5CloseButton = null;
	oyun5SuccessShown = false;
	oyun5DragEnabled = false;
	oyun5NextEnabled = false;
	oyun5ResultBackgroundInstances = [];
	oyun5ResultOriginalOpacities = new Map();
	menuButton = null;
	homeButton = null;
	soundButton = null;
	menuOpen = false;
	hoveredInstance = null;
	hoveredBaseWidth = 0;
	hoveredBaseHeight = 0;
	hoverProgress = 0;
	hoverGlowInstance = null;
	oyun6RestartEnabled = false;

	initializeGlobalMenu(runtime);
	setPointerCursor(runtime, false);

	if (layout.name === "giris")
	{
		// Giris sesleri tamamlanana kadar fon muzigi calmasin.
		if (!girisIntroductionCompleted)
			stopBackgroundMusic();
		prepareGears(runtime.objects.cark, 42);
		const baseLayer = layout.getLayer(0);

		// Makine gorselindeki gri lambalar PNG'ye gomulu. Renkli ve bagimsiz
		// isiklari, makinenin uzerine Construct renderer ile ciziyoruz.
		const machine = runtime.objects.makine?.getFirstInstance();
		if (machine)
			baseLayer.addEventListener("afterdraw", event => drawMachineLamps(event.renderer, machine));

		infoPanel = runtime.objects.bilgi?.getFirstInstance() ?? null;
		if (infoPanel)
		{
			infoPanel.isVisible = false;
		}

		updateGirisControls(runtime);
		if (!girisIntroductionCompleted)
			initializeGirisInstruction(runtime);
	}
	else if (layout.name === "bilgi" || layout.name === "kaynakca")
	{
		for (const objectName of ["bilgi", "btn_kapat", "btn_kaynakca"])
		{
			for (const instance of runtime.objects[objectName]?.instances() ?? [])
				instance.stopAnimation();
		}
	}
	else if (layout.name === "oyun1")
	{
		// Makine sabit kalir; altindaki uc ayri cark nesnesi doner.
		prepareGears(runtime.objects.cark, 42);

		const machine = runtime.objects.makine_oyun1?.getFirstInstance();
		if (machine)
		{
			machine.stopAnimation();
			machine.animationFrame = 0;
		}

		initializeOyun1Cards(runtime);
		initializeOyun1Messages(runtime);
		oyun1WrongCloseButton = runtime.objects.btn_kapat?.getFirstInstance() ?? null;
		if (oyun1WrongCloseButton)
			oyun1WrongCloseButton.isVisible = false;

		oyun1NextButton = runtime.objects.btn_ileri?.getFirstInstance() ?? null;
		if (oyun1NextButton)
			oyun1NextButton.isVisible = false;

		initializeOyun1MachineLights(runtime);
		initializeOyun1Instruction(runtime);
	}
	else if (layout.name === "oyun2")
	{
		initializeOyun2(runtime);
		initializeGameInstructionSequence(runtime, "oyun2", ["4.webm"], () =>
		{
			oyun2DragEnabled = true;
		});
	}
	else if (layout.name === "oyun3")
	{
		initializeOyun3(runtime);
		initializeGameInstructionSequence(runtime, "oyun3", ["6.webm", "7.webm"], () =>
		{
			oyun3DragEnabled = true;
		});
	}
	else if (layout.name === "oyun4")
	{
		initializeOyun4(runtime);
		initializeGameInstructionSequence(runtime, "oyun4", ["9.webm", "10.webm"], () =>
		{
			oyun4DragEnabled = true;
		});
	}
	else if (layout.name === "oyun5")
	{
		initializeOyun5(runtime);
		initializeGameInstructionSequence(runtime, "oyun5", ["12.webm"], () =>
		{
			oyun5DragEnabled = true;
		});
	}
	else if (layout.name === "oyun6")
	{
		const restartButton = runtime.objects.btn_yeniden?.getFirstInstance() ?? null;
		if (restartButton)
		{
			restartButton.isVisible = false;
			restartButton.opacity = 1;
		}
		initializeGameInstructionSequence(runtime, "oyun6", ["14.webm"], () =>
		{
			oyun6RestartEnabled = true;
			if (restartButton)
				restartButton.isVisible = true;
		});
	}
}

function createInfoCloseButton(runtime)
{
	const objectType = runtime.objects.btn_kapat;
	if (!objectType)
		return null;

	const closeButton = objectType.createInstance(0, 0, 0);
	closeButton.stopAnimation();
	closeButton.setOrigin(0.5, 0.5);
	closeButton.width = 91;
	closeButton.height = 92;
	closeButton.isVisible = false;
	closeButton.isCollisionEnabled = true;

	return closeButton;
}

function initializeOyun1Messages(runtime)
{
	const messages = runtime.objects.yonerge_oyun1
		? [...runtime.objects.yonerge_oyun1.instances()]
		: [];

	oyun1SuccessMessage = messages.find(message => message.animationFrame === 1) ?? null;
	oyun1WrongMessage = messages.find(message => message.animationFrame === 2) ?? null;

	if (oyun1SuccessMessage)
		oyun1SuccessMessage.isVisible = false;

	if (oyun1WrongMessage)
		oyun1WrongMessage.isVisible = false;
}

function initializeOyun1MachineLights(runtime)
{
	const lights = runtime.objects.makine_isik
		? [...runtime.objects.makine_isik.instances()]
		: [];

	oyun1CorrectLight = lights.find(light => light.animationFrame === 0) ?? null;
	oyun1WrongLight = lights.find(light => light.animationFrame === 1) ?? null;

	for (const light of lights)
	{
		light.isVisible = false;
		light.opacity = 1;
	}
}

function startOyun1MachineLight(frame)
{
	if (oyun1CorrectLight)
		oyun1CorrectLight.isVisible = false;

	if (oyun1WrongLight)
		oyun1WrongLight.isVisible = false;

	const light = frame === 0 ? oyun1CorrectLight : oyun1WrongLight;
	if (!light)
	{
		oyun1MachineLightEffect = null;
		return;
	}

	light.opacity = 1;
	light.isVisible = true;
	light.moveToTop();
	oyun1MachineLightEffect = {
		light,
		remaining: 2.5,
		blinkTime: 0
	};
}

function animateOyun1MachineLight(dt)
{
	if (!oyun1MachineLightEffect)
		return;

	const effect = oyun1MachineLightEffect;
	effect.remaining = Math.max(0, effect.remaining - dt);
	effect.blinkTime += dt;
	effect.light.isVisible = Math.floor(effect.blinkTime / 0.16) % 2 === 0;

	if (effect.remaining === 0)
	{
		effect.light.isVisible = false;
		effect.light.opacity = 1;
		oyun1MachineLightEffect = null;
	}
}

function initializeOyun2(runtime)
{
	oyun2Scale = runtime.objects.terazi_oyun2?.getFirstInstance() ?? null;
	if (oyun2Scale)
	{
		const frame0 = OYUN2_EMPTY_PAN_POSITIONS[0];
		const pixelScale = Math.min(
			Math.abs(oyun2Scale.width) / frame0.width,
			Math.abs(oyun2Scale.height) / frame0.height
		);
		const imageLeft = oyun2Scale.x - oyun2Scale.originX * oyun2Scale.width;
		const imageTop = oyun2Scale.y - oyun2Scale.originY * oyun2Scale.height;
		oyun2ScaleTransform = {
			baseCenterX: imageLeft + frame0.baseCenterX * pixelScale,
			baseBottomY: imageTop + frame0.baseBottomY * pixelScale,
			pixelScale,
			originX: oyun2Scale.originX,
			originY: oyun2Scale.originY
		};
		oyun2Scale.stopAnimation();
		setOyun2ScaleFrame(OYUN2_UNBALANCED_FRAMES[0]);
	}

	const cards = runtime.objects.nesne_oyun2
		? [...runtime.objects.nesne_oyun2.instances()]
		: [];

	for (const card of cards)
	{
		card.stopAnimation();
		// Secenekler oyun alaninda net gorunmeleri icin 355x355 kalir.
		card.width = OYUN2_CARD_OPTION_SIZE;
		card.height = OYUN2_CARD_OPTION_SIZE;
		oyun2CardStarts.set(card.uid, {
			x: card.x,
			y: card.y,
			width: card.width,
			height: card.height,
			originX: card.originX,
			originY: card.originY
		});
	}

	const messages = runtime.objects.yonerge_oyun2
		? [...runtime.objects.yonerge_oyun2.instances()]
		: [];
	oyun2SuccessMessage = messages.find(message => message.animationFrame === 1) ?? null;
	oyun2WrongMessage = messages.find(message => message.animationFrame === 2) ?? null;

	if (oyun2SuccessMessage)
		oyun2SuccessMessage.isVisible = false;

	if (oyun2WrongMessage)
		oyun2WrongMessage.isVisible = false;

	oyun2NextButton = runtime.objects.btn_ileri?.getFirstInstance() ?? null;
	if (oyun2NextButton)
		oyun2NextButton.isVisible = false;

	oyun2CloseButton = runtime.objects.btn_kapat?.getFirstInstance() ?? null;
	if (oyun2CloseButton)
		oyun2CloseButton.isVisible = false;
}

function initializeOyun3(runtime)
{
	oyun3Lock = runtime.objects.kilit_oyun3?.getFirstInstance() ?? null;
	if (oyun3Lock)
	{
		oyun3Lock.stopAnimation();
		oyun3Lock.animationFrame = 0;
	}

	const cards = runtime.objects.nesne_oyun3
		? [...runtime.objects.nesne_oyun3.instances()]
		: [];
	for (const card of cards)
	{
		card.stopAnimation();
		oyun3CardStarts.set(card.uid, {
			x: card.x,
			y: card.y,
			width: card.width,
			height: card.height,
			originX: card.originX,
			originY: card.originY
		});
	}

	const messages = runtime.objects.yonerge_oyun3
		? [...runtime.objects.yonerge_oyun3.instances()]
		: [];
	oyun3SuccessMessage = messages.find(message => message.animationFrame === 2) ?? null;
	oyun3WrongMessage = messages.find(message => message.animationFrame === 3) ?? null;
	if (oyun3SuccessMessage)
		oyun3SuccessMessage.isVisible = false;
	if (oyun3WrongMessage)
		oyun3WrongMessage.isVisible = false;

	oyun3NextButton = runtime.objects.btn_ileri?.getFirstInstance() ?? null;
	if (oyun3NextButton)
		oyun3NextButton.isVisible = false;
	oyun3CloseButton = runtime.objects.btn_kapat?.getFirstInstance() ?? null;
	if (oyun3CloseButton)
		oyun3CloseButton.isVisible = false;
}

function initializeOyun4(runtime)
{
	const gears = runtime.objects.cark_oyun4
		? [...runtime.objects.cark_oyun4.instances()]
		: [];
	oyun4TargetGear = gears.find(gear => gear.animationFrame === 1)
		?? gears.sort((a, b) => b.width * b.height - a.width * a.height)[0]
		?? null;

	const cards = runtime.objects.nesne_oyun4
		? [...runtime.objects.nesne_oyun4.instances()]
		: [];
	for (const card of cards)
	{
		card.stopAnimation();
		oyun4CardStarts.set(card.uid, {
			x: card.x,
			y: card.y,
			width: card.width,
			height: card.height,
			originX: card.originX,
			originY: card.originY
		});
	}

	const messages = runtime.objects.yonerge_oyun4
		? [...runtime.objects.yonerge_oyun4.instances()]
		: [];
	oyun4SuccessMessage = messages.find(message => message.animationFrame === 2) ?? null;
	oyun4WrongMessage = messages.find(message => message.animationFrame === 3) ?? null;
	if (oyun4SuccessMessage)
		oyun4SuccessMessage.isVisible = false;
	if (oyun4WrongMessage)
		oyun4WrongMessage.isVisible = false;

	oyun4NextButton = runtime.objects.btn_ileri?.getFirstInstance() ?? null;
	if (oyun4NextButton)
		oyun4NextButton.isVisible = false;
	oyun4CloseButton = runtime.objects.btn_kapat?.getFirstInstance() ?? null;
	if (oyun4CloseButton)
		oyun4CloseButton.isVisible = false;
}

function initializeOyun5(runtime)
{
	const puzzleInstances = runtime.objects.nesne_oyun5
		? [...runtime.objects.nesne_oyun5.instances()]
		: [];
	oyun5Board = puzzleInstances.find(instance => instance.animationFrame === 0) ?? null;

	for (const piece of puzzleInstances)
	{
		piece.stopAnimation();
		if (piece.animationFrame === 0)
			continue;

		oyun5PieceStarts.set(piece.uid, {
			x: piece.x,
			y: piece.y,
			width: piece.width,
			height: piece.height,
			originX: piece.originX,
			originY: piece.originY
		});
	}

	const messages = runtime.objects.yonerge_oyun5
		? [...runtime.objects.yonerge_oyun5.instances()]
		: [];
	oyun5SuccessMessage = messages.find(message => message.animationFrame === 1) ?? null;
	oyun5WrongMessage = messages.find(message => message.animationFrame === 2) ?? null;
	if (oyun5SuccessMessage)
		oyun5SuccessMessage.isVisible = false;
	if (oyun5WrongMessage)
		oyun5WrongMessage.isVisible = false;

	oyun5NextButton = runtime.objects.btn_ileri?.getFirstInstance() ?? null;
	if (oyun5NextButton)
		oyun5NextButton.isVisible = false;
	oyun5CloseButton = runtime.objects.btn_kapat?.getFirstInstance() ?? null;
	if (oyun5CloseButton)
		oyun5CloseButton.isVisible = false;
}

function initializeGlobalMenu(runtime)
{
	menuButton = runtime.objects.btn_ucnokta?.getFirstInstance() ?? null;
	homeButton = runtime.objects.btn_ev?.getFirstInstance() ?? null;
	soundButton = runtime.objects.btn_ses?.getFirstInstance() ?? null;

	if (menuButton)
	{
		menuButton.setPosition(1835, 79);
		menuButton.isVisible = true;
		menuButton.moveToTop();
	}
	if (homeButton)
	{
		homeButton.setPosition(1835, 175);
		homeButton.isVisible = false;
	}
	if (soundButton)
	{
		soundButton.setPosition(1835, 270);
		soundButton.stopAnimation();
		soundButton.animationFrame = isProjectAudioMuted ? 1 : 0;
		soundButton.isVisible = false;
	}
}

function toggleGlobalMenu()
{
	menuOpen = !menuOpen;
	if (homeButton)
	{
		homeButton.isVisible = menuOpen;
		if (menuOpen)
			homeButton.moveToTop();
	}
	if (soundButton)
	{
		soundButton.isVisible = menuOpen;
		if (menuOpen)
			soundButton.moveToTop();
	}
	if (menuButton)
		menuButton.moveToTop();
}

async function initializeBackgroundMusic(runtime)
{
	if (backgroundMusicElement || backgroundMusicSource || backgroundMusicLoadPromise)
		return;

	const playbackToken = backgroundMusicToken;
	const loadPromise = (async () =>
	{
		const musicUrl = runtime.assets.getMediaFileUrl("Fon2.webm");
		if (typeof globalThis.Audio === "function")
		{
			const music = new globalThis.Audio();
			music.autoplay = false;
			music.loop = true;
			music.preload = "auto";
			music.playsInline = true;
			music.volume = getBackgroundMusicTargetVolume();
			music.muted = isProjectAudioMuted;
			music.src = musicUrl;
			if (playbackToken !== backgroundMusicToken)
				return;
			backgroundMusicElement = music;

			try
			{
				await music.play();
			}
			catch (error)
			{
				// Tarayici otomatik oynatmayi engellerse ilk tiklama devam ettirir.
			}
			return;
		}

		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");

		const musicData = await runtime.assets.fetchArrayBuffer(musicUrl);
		const musicBuffer = await audio.audioContext.decodeAudioData(musicData);
		if (playbackToken !== backgroundMusicToken)
			return;
		const source = audio.audioContext.createBufferSource();
		const gain = audio.audioContext.createGain();
		source.buffer = musicBuffer;
		source.loop = true;
		gain.gain.value = getBackgroundMusicTargetVolume();
		source.connect(gain);
		gain.connect(audio.destinationNode);
		source.start();
		backgroundMusicSource = source;
		backgroundMusicGain = gain;
		tryResumeBackgroundMusic(runtime);
	})();
	backgroundMusicLoadPromise = loadPromise;

	try
	{
		await loadPromise;
	}
	catch (error)
	{
		console.warn("Fon2.webm baslatilamadi:", error);
	}
	finally
	{
		if (backgroundMusicLoadPromise === loadPromise)
			backgroundMusicLoadPromise = null;
	}
}

function stopBackgroundMusic()
{
	backgroundMusicToken += 1;

	if (backgroundMusicElement)
	{
		backgroundMusicElement.pause();
		backgroundMusicElement.currentTime = 0;
		backgroundMusicElement.src = "";
		backgroundMusicElement = null;
	}

	if (backgroundMusicSource)
	{
		try { backgroundMusicSource.stop(); } catch (error) {}
		backgroundMusicSource.disconnect();
		backgroundMusicSource = null;
	}

	if (backgroundMusicGain)
	{
		backgroundMusicGain.disconnect();
		backgroundMusicGain = null;
	}

	backgroundMusicLoadPromise = null;
}

function tryResumeBackgroundMusic(runtime)
{
	if (backgroundMusicElement?.paused)
		backgroundMusicElement.play().catch(() => {});

	const audioContext = runtime.objects.Audio?.audioContext;
	if (audioContext?.state === "suspended")
		audioContext.resume().catch(() => {});
}

function toggleProjectAudio(runtime)
{
	isProjectAudioMuted = !isProjectAudioMuted;

	updateBackgroundMusicVolume();
	if (soundButton)
		soundButton.animationFrame = isProjectAudioMuted ? 1 : 0;

	if (!isProjectAudioMuted)
		tryResumeBackgroundMusic(runtime);
}

function getBackgroundMusicTargetVolume()
{
	if (isProjectAudioMuted)
		return 0;

	return foregroundAudioPlaybackCount > 0
		? DUCKED_BACKGROUND_MUSIC_VOLUME
		: BACKGROUND_MUSIC_VOLUME;
}

function updateBackgroundMusicVolume()
{
	const volume = getBackgroundMusicTargetVolume();
	if (backgroundMusicElement)
	{
		backgroundMusicElement.muted = isProjectAudioMuted;
		backgroundMusicElement.volume = volume;
	}
	if (backgroundMusicGain)
		backgroundMusicGain.gain.value = volume;
}

function beginForegroundAudioPlayback()
{
	foregroundAudioPlaybackCount += 1;
	updateBackgroundMusicVolume();
}

function endForegroundAudioPlayback()
{
	foregroundAudioPlaybackCount = Math.max(0, foregroundAudioPlaybackCount - 1);
	updateBackgroundMusicVolume();
}

async function loadForegroundAudioBuffer(runtime, audioContext, fileName)
{
	if (foregroundAudioBuffers.has(fileName))
		return foregroundAudioBuffers.get(fileName);

	if (!foregroundAudioLoadPromises.has(fileName))
	{
		const loadPromise = (async () =>
		{
			const audioUrl = runtime.assets.getMediaFileUrl(fileName);
			const audioData = await runtime.assets.fetchArrayBuffer(audioUrl);
			return audioContext.decodeAudioData(audioData);
		})();
		foregroundAudioLoadPromises.set(fileName, loadPromise);
	}

	try
	{
		const audioBuffer = await foregroundAudioLoadPromises.get(fileName);
		foregroundAudioBuffers.set(fileName, audioBuffer);
		return audioBuffer;
	}
	finally
	{
		foregroundAudioLoadPromises.delete(fileName);
	}
}

async function playAnswerFeedback(runtime, fileName)
{
	const playbackToken = answerFeedbackToken;
	const layoutName = runtime.layout.name;

	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, fileName);
		if (playbackToken !== answerFeedbackToken || runtime.layout.name !== layoutName)
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (answerFeedbackSources.delete(source))
				endForegroundAudioPlayback();
			source.disconnect();
		};

		answerFeedbackSources.add(source);
		beginForegroundAudioPlayback();
		source.start();
	}
	catch (error)
	{
		console.warn(`${fileName} oynatilamadi:`, error);
	}
}

function stopAnswerFeedbackAudios()
{
	answerFeedbackToken += 1;
	for (const source of answerFeedbackSources)
	{
		source.onended = null;
		try { source.stop(); } catch (error) {}
		source.disconnect();
		endForegroundAudioPlayback();
	}
	answerFeedbackSources.clear();
}

function initializeGirisInstruction(runtime)
{
	const startButton = runtime.objects.btn_basla?.getFirstInstance() ?? null;
	if (startButton)
		startButton.isVisible = false;

	const playbackToken = ++girisInstructionToken;
	playGirisInstructionAtIndex(
		runtime,
		["Lab.webm", "1.webm"],
		0,
		playbackToken,
		startButton
	);
}

function updateGirisControls(runtime)
{
	const infoButton = runtime.objects.btn_info?.getFirstInstance();
	if (infoButton)
		infoButton.opacity = girisIntroductionCompleted ? 1 : 0.55;
	if (menuButton)
		menuButton.opacity = girisIntroductionCompleted ? 1 : 0.55;
	const startButton = runtime.objects.btn_basla?.getFirstInstance();
	if (startButton)
		startButton.isVisible = girisIntroductionCompleted;
}

function restartGameFromGiris(runtime)
{
	girisIntroductionCompleted = false;
	isProjectAudioMuted = false;
	stopBackgroundMusic();
	runtime.goToLayout("giris");
}

async function playGirisInstructionAtIndex(runtime, fileNames, index, playbackToken, startButton)
{
	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, fileNames[index]);
		if (playbackToken !== girisInstructionToken || runtime.layout.name !== "giris")
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (girisInstructionSource === source)
				girisInstructionSource = null;
			source.disconnect();

			if (playbackToken !== girisInstructionToken || runtime.layout.name !== "giris")
				return;
			if (index + 1 < fileNames.length)
			{
				playGirisInstructionAtIndex(runtime, fileNames, index + 1, playbackToken, startButton);
				return;
			}

			finishGirisInstructionSequence(runtime, playbackToken, startButton);
		};

		girisInstructionSource = source;
		if (!girisInstructionIsDucking)
		{
			beginForegroundAudioPlayback();
			girisInstructionIsDucking = true;
		}
		source.start();
	}
	catch (error)
	{
		console.warn(`${fileNames[index]} oynatilamadi:`, error);
		if (playbackToken !== girisInstructionToken || runtime.layout.name !== "giris")
			return;
		if (index + 1 < fileNames.length)
		{
			playGirisInstructionAtIndex(runtime, fileNames, index + 1, playbackToken, startButton);
			return;
		}
		finishGirisInstructionSequence(runtime, playbackToken, startButton);
	}
}

function finishGirisInstructionSequence(runtime, playbackToken, startButton)
{
	if (playbackToken !== girisInstructionToken || runtime.layout.name !== "giris")
		return;

	stopGirisInstructionDucking();
	girisIntroductionCompleted = true;
	updateGirisControls(runtime);
	if (startButton)
		startButton.isVisible = true;
	initializeBackgroundMusic(runtime);
}

function stopGirisInstructionDucking()
{
	if (!girisInstructionIsDucking)
		return;

	girisInstructionIsDucking = false;
	endForegroundAudioPlayback();
}

function stopGirisInstruction()
{
	girisInstructionToken += 1;
	stopGirisInstructionDucking();
	if (!girisInstructionSource)
		return;

	const source = girisInstructionSource;
	girisInstructionSource = null;
	source.onended = null;
	try
	{
		source.stop();
	}
	catch (error)
	{
		// Ses zaten bitmisse stop cagrisini yok say.
	}
	source.disconnect();
}

async function initializeOyun1Instruction(runtime)
{
	oyun1DragEnabled = false;
	const playbackToken = ++oyun1InstructionToken;

	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, "2.webm");
		if (playbackToken !== oyun1InstructionToken || runtime.layout.name !== "oyun1")
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (oyun1InstructionSource === source)
			{
				stopOyun1InstructionDucking();
				oyun1InstructionSource = null;
			}
			source.disconnect();
			if (playbackToken === oyun1InstructionToken && runtime.layout.name === "oyun1")
				oyun1DragEnabled = true;
		};

		oyun1InstructionSource = source;
		source.start();
		beginForegroundAudioPlayback();
		oyun1InstructionIsDucking = true;
	}
	catch (error)
	{
		console.warn("2.webm oynatilamadi:", error);
		if (playbackToken === oyun1InstructionToken && runtime.layout.name === "oyun1")
			oyun1DragEnabled = true;
	}
}

async function initializeOyun1SuccessAudio(runtime)
{
	oyun1NextEnabled = false;
	if (oyun1NextButton)
		oyun1NextButton.opacity = 0.55;
	const playbackToken = ++oyun1SuccessAudioToken;

	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, "3.webm");
		if (playbackToken !== oyun1SuccessAudioToken || runtime.layout.name !== "oyun1")
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (oyun1SuccessAudioSource === source)
			{
				stopOyun1SuccessAudioDucking();
				oyun1SuccessAudioSource = null;
			}
			source.disconnect();
			if (playbackToken === oyun1SuccessAudioToken && runtime.layout.name === "oyun1")
			{
				oyun1NextEnabled = true;
				if (oyun1NextButton)
					oyun1NextButton.opacity = 1;
			}
		};

		oyun1SuccessAudioSource = source;
		source.start();
		beginForegroundAudioPlayback();
		oyun1SuccessAudioIsDucking = true;
	}
	catch (error)
	{
		console.warn("3.webm oynatilamadi:", error);
		if (playbackToken === oyun1SuccessAudioToken && runtime.layout.name === "oyun1")
		{
			oyun1NextEnabled = true;
			if (oyun1NextButton)
				oyun1NextButton.opacity = 1;
		}
	}
}

function stopOyun1InstructionDucking()
{
	if (!oyun1InstructionIsDucking)
		return;

	oyun1InstructionIsDucking = false;
	endForegroundAudioPlayback();
}

function stopOyun1SuccessAudioDucking()
{
	if (!oyun1SuccessAudioIsDucking)
		return;

	oyun1SuccessAudioIsDucking = false;
	endForegroundAudioPlayback();
}

function stopOyun1Audios()
{
	oyun1InstructionToken += 1;
	oyun1SuccessAudioToken += 1;

	if (oyun1InstructionSource)
	{
		const source = oyun1InstructionSource;
		oyun1InstructionSource = null;
		stopOyun1InstructionDucking();
		source.onended = null;
		try { source.stop(); } catch (error) {}
		source.disconnect();
	}

	if (oyun1SuccessAudioSource)
	{
		const source = oyun1SuccessAudioSource;
		oyun1SuccessAudioSource = null;
		stopOyun1SuccessAudioDucking();
		source.onended = null;
		try { source.stop(); } catch (error) {}
		source.disconnect();
	}
}

function initializeGameInstructionSequence(runtime, layoutName, fileNames, onReady)
{
	const playbackToken = ++gameInstructionToken;
	playGameInstructionAtIndex(runtime, layoutName, fileNames, 0, playbackToken, onReady);
}

async function playGameInstructionAtIndex(runtime, layoutName, fileNames, index, playbackToken, onReady)
{
	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, fileNames[index]);
		if (playbackToken !== gameInstructionToken || runtime.layout.name !== layoutName)
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (gameInstructionSource === source)
				gameInstructionSource = null;
			source.disconnect();

			if (playbackToken !== gameInstructionToken || runtime.layout.name !== layoutName)
				return;
			if (index + 1 < fileNames.length)
			{
				playGameInstructionAtIndex(runtime, layoutName, fileNames, index + 1, playbackToken, onReady);
				return;
			}

			stopGameInstructionDucking();
			onReady();
		};

		gameInstructionSource = source;
		if (!gameInstructionIsDucking)
		{
			beginForegroundAudioPlayback();
			gameInstructionIsDucking = true;
		}
		source.start();
	}
	catch (error)
	{
		console.warn(`${fileNames[index]} oynatilamadi:`, error);
		if (playbackToken === gameInstructionToken && runtime.layout.name === layoutName)
		{
			stopGameInstructionDucking();
			onReady();
		}
	}
}

async function initializeGameSuccessAudio(runtime, layoutName, fileName, button, onReady)
{
	if (button)
		button.opacity = 0.55;
	const playbackToken = ++gameSuccessAudioToken;

	try
	{
		const audio = runtime.objects.Audio;
		if (!audio?.audioContext || !audio?.destinationNode)
			throw new Error("Construct Audio scripting interface is unavailable.");
		if (audio.audioContext.state === "suspended" && audio.audioContext.resume)
			audio.audioContext.resume().catch(() => {});

		const audioBuffer = await loadForegroundAudioBuffer(runtime, audio.audioContext, fileName);
		if (playbackToken !== gameSuccessAudioToken || runtime.layout.name !== layoutName)
			return;

		const source = audio.audioContext.createBufferSource();
		source.buffer = audioBuffer;
		source.connect(audio.destinationNode);
		source.onended = () =>
		{
			if (gameSuccessAudioSource === source)
			{
				gameSuccessAudioSource = null;
				stopGameSuccessAudioDucking();
			}
			source.disconnect();
			if (playbackToken === gameSuccessAudioToken && runtime.layout.name === layoutName)
			{
				if (button)
					button.opacity = 1;
				onReady();
			}
		};

		gameSuccessAudioSource = source;
		beginForegroundAudioPlayback();
		gameSuccessAudioIsDucking = true;
		source.start();
	}
	catch (error)
	{
		console.warn(`${fileName} oynatilamadi:`, error);
		if (playbackToken === gameSuccessAudioToken && runtime.layout.name === layoutName)
		{
			if (button)
				button.opacity = 1;
			onReady();
		}
	}
}

function stopGameInstructionDucking()
{
	if (!gameInstructionIsDucking)
		return;
	gameInstructionIsDucking = false;
	endForegroundAudioPlayback();
}

function stopGameSuccessAudioDucking()
{
	if (!gameSuccessAudioIsDucking)
		return;
	gameSuccessAudioIsDucking = false;
	endForegroundAudioPlayback();
}

function stopGameAudios()
{
	gameInstructionToken += 1;
	gameSuccessAudioToken += 1;

	if (gameInstructionSource)
	{
		const source = gameInstructionSource;
		gameInstructionSource = null;
		source.onended = null;
		try { source.stop(); } catch (error) {}
		source.disconnect();
	}
	stopGameInstructionDucking();

	if (gameSuccessAudioSource)
	{
		const source = gameSuccessAudioSource;
		gameSuccessAudioSource = null;
		source.onended = null;
		try { source.stop(); } catch (error) {}
		source.disconnect();
	}
	stopGameSuccessAudioDucking();
}

function updateHover(runtime, event)
{
	if (event.pointerType === "touch" || oyun1Drag || oyun2Drag || oyun3Drag || oyun4Drag || oyun5Drag)
	{
		clearHover(runtime);
		return;
	}

	const layer = runtime.layout.getLayer(0);
	const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);
	const candidates = getInteractiveInstances(runtime)
		.filter(instance => instance?.isVisible && instance.opacity > 0.05)
		.sort((a, b) => (b.zIndex ?? 0) - (a.zIndex ?? 0));
	const nextHovered = candidates.find(instance => instance.containsPoint(x, y)) ?? null;
	if (nextHovered === hoveredInstance)
		return;

	clearHover(runtime);
	if (!nextHovered)
		return;

	hoveredInstance = nextHovered;
	hoveredBaseWidth = nextHovered.width;
	hoveredBaseHeight = nextHovered.height;
	hoverProgress = 0;
	hoverGlowInstance = createHoverGlow(runtime, nextHovered);
	setPointerCursor(runtime, true);
}

function getInteractiveInstances(runtime)
{
	const instances = [];
	const add = instance =>
	{
		if (instance && !hoverGlowInstances.has(instance) && !instances.includes(instance))
			instances.push(instance);
	};

	if (runtime.layout.name !== "giris" || girisIntroductionCompleted)
		add(menuButton);
	if (menuOpen)
	{
		add(homeButton);
		add(soundButton);
	}

	const layoutName = runtime.layout.name;
	if (layoutName === "bilgi" || layoutName === "kaynakca")
	{
		add(runtime.objects.btn_kapat?.getFirstInstance());
		if (layoutName === "bilgi")
			add(runtime.objects.btn_kaynakca?.getFirstInstance());
	}
	else if (layoutName === "giris")
	{
		if (!girisIntroductionCompleted)
			return instances.filter(instance => instance.isVisible);
		if (infoOpen)
			add(infoCloseButton);
		else
		{
			add(runtime.objects.btn_info?.getFirstInstance());
			add(runtime.objects.btn_basla?.getFirstInstance());
		}
	}
	else if (layoutName === "oyun1")
	{
		if (oyun1SuccessShown)
		{
			if (oyun1NextEnabled)
				add(oyun1NextButton);
		}
		else if (oyun1WrongMessage?.isVisible)
			add(oyun1WrongCloseButton);
		else if (oyun1DragEnabled && runtime.objects.nesne_oyun1)
		{
			for (const card of runtime.objects.nesne_oyun1.instances())
				if (!oyun1PlacedCards.has(card.uid) && !oyun1ReturningCardIds.has(card.uid))
					add(card);
		}
	}
	else if (layoutName === "oyun2")
	{
		if (oyun2SuccessShown)
		{
			if (oyun2NextEnabled)
				add(oyun2NextButton);
		}
		else if (oyun2WrongMessage?.isVisible)
			add(oyun2CloseButton);
		else if (oyun2DragEnabled && !oyun2Balanced && runtime.objects.nesne_oyun2)
		{
			for (const card of runtime.objects.nesne_oyun2.instances())
				if (!oyun2ReturningCardIds.has(card.uid))
					add(card);
		}
	}
	else if (layoutName === "oyun3")
	{
		if (oyun3SuccessShown)
		{
			if (oyun3NextEnabled)
				add(oyun3NextButton);
		}
		else if (oyun3WrongMessage?.isVisible)
			add(oyun3CloseButton);
		else if (oyun3DragEnabled && runtime.objects.nesne_oyun3)
		{
			for (const card of runtime.objects.nesne_oyun3.instances())
				if (!oyun3ReturningCardIds.has(card.uid))
					add(card);
		}
	}
	else if (layoutName === "oyun4")
	{
		if (oyun4SuccessShown)
		{
			if (oyun4NextEnabled)
				add(oyun4NextButton);
		}
		else if (oyun4WrongMessage?.isVisible)
			add(oyun4CloseButton);
		else if (oyun4DragEnabled && runtime.objects.nesne_oyun4)
		{
			for (const card of runtime.objects.nesne_oyun4.instances())
				if (!oyun4ReturningCardIds.has(card.uid))
					add(card);
		}
	}
	else if (layoutName === "oyun5")
	{
		if (oyun5SuccessShown)
		{
			if (oyun5NextEnabled)
				add(oyun5NextButton);
		}
		else if (oyun5WrongMessage?.isVisible)
			add(oyun5CloseButton);
		else if (oyun5DragEnabled && runtime.objects.nesne_oyun5)
		{
			for (const piece of runtime.objects.nesne_oyun5.instances())
				if (piece.animationFrame > 0
					&& !oyun5PlacedPieces.has(piece.uid)
					&& !oyun5ReturningPieceIds.has(piece.uid))
					add(piece);
		}
	}
	else if (layoutName === "oyun6" && oyun6RestartEnabled)
		add(runtime.objects.btn_yeniden?.getFirstInstance());

	return instances;
}

function clearHover(runtime)
{
	if (hoveredInstance)
	{
		try
		{
			hoveredInstance.width = hoveredBaseWidth;
			hoveredInstance.height = hoveredBaseHeight;
		}
		catch (error)
		{
			// Layout degisiminde eski instance yok edilmis olabilir.
		}
	}
	if (hoverGlowInstance)
	{
		hoverGlowInstance.isVisible = false;
		if (typeof hoverGlowInstance.destroy === "function")
			hoverGlowInstance.destroy();
	}

	hoveredInstance = null;
	hoveredBaseWidth = 0;
	hoveredBaseHeight = 0;
	hoverProgress = 0;
	hoverGlowInstance = null;
	setPointerCursor(runtime, false);
}

function setPointerCursor(runtime, isPointer)
{
	const cursor = isPointer ? "pointer" : "default";
	if (runtime.mouse)
		runtime.mouse.setCursorStyle(cursor);
	else if (runtime.canvas?.style)
		runtime.canvas.style.cursor = cursor;
	else if (typeof document !== "undefined")
		document.body.style.cursor = cursor;
}

function createHoverGlow(runtime, instance)
{
	const objectType = findObjectTypeForInstance(runtime, instance);
	if (!objectType)
		return null;

	const glow = objectType.createInstance(instance.layer.index, instance.x, instance.y);
	hoverGlowInstances.add(glow);
	if (typeof glow.setOrigin === "function")
		glow.setOrigin(instance.originX, instance.originY);
	glow.animationFrame = instance.animationFrame;
	glow.angle = instance.angle;
	glow.setSize(hoveredBaseWidth, hoveredBaseHeight);
	glow.opacity = 0;
	glow.isVisible = false;
	glow.isCollisionEnabled = false;
	glow.colorRgb = [0.55, 0.85, 1];
	glow.blendMode = "additive";
	glow.moveAdjacentToInstance(instance, false);
	return glow;
}

function findObjectTypeForInstance(runtime, targetInstance)
{
	for (const objectType of Object.values(runtime.objects))
	{
		if (typeof objectType?.instances !== "function")
			continue;

		for (const instance of objectType.instances())
			if (instance === targetInstance)
				return objectType;
	}

	return null;
}

function animateHoverEffect(runtime)
{
	if (!hoveredInstance)
		return;

	if (!hoveredInstance.isVisible)
	{
		clearHover(runtime);
		return;
	}

	hoverProgress = Math.min(1, hoverProgress + runtime.dt * 11);
	const eased = 1 - Math.pow(1 - hoverProgress, 3);
	const objectScale = 1 + eased * 0.08;
	hoveredInstance.setSize(hoveredBaseWidth * objectScale, hoveredBaseHeight * objectScale);

	if (!hoverGlowInstance)
		return;

	const pulse = 0.88 + Math.sin(runtime.tickCount * 0.08) * 0.12;
	const glowScale = objectScale + eased * 0.15;
	hoverGlowInstance.animationFrame = hoveredInstance.animationFrame;
	hoverGlowInstance.angle = hoveredInstance.angle;
	hoverGlowInstance.setPosition(hoveredInstance.x, hoveredInstance.y);
	hoverGlowInstance.setSize(hoveredBaseWidth * glowScale, hoveredBaseHeight * glowScale);
	hoverGlowInstance.opacity = 0.3 * eased * pulse;
	hoverGlowInstance.isVisible = true;
	hoverGlowInstance.moveAdjacentToInstance(hoveredInstance, false);
}

function collectBackgroundInstances(runtime, layout)
{
	const seen = new Set();

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance) || instance === infoPanel || instance === infoCloseButton)
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				backgroundInstances.push(instance);
				backgroundOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function prepareGears(objectClass, baseSpeed, shouldRotate = () => true)
{
	if (!objectClass)
		return;

	let index = 0;

	for (const gear of objectClass.instances())
	{
		if (!shouldRotate(gear))
			continue;

		// Mevcut yerlesimi bozmadan donus merkezini tam ortaya al.
		const oldOriginX = gear.originX;
		const oldOriginY = gear.originY;
		gear.x += (0.5 - oldOriginX) * gear.width;
		gear.y += (0.5 - oldOriginY) * gear.height;
		gear.setOrigin(0.5, 0.5);

		rotatingGears.push({
			instance: gear,
			speed: (baseSpeed + index * 11) * DEG_TO_RAD
		});

		index++;
	}
}

function onPointerDown(runtime, event)
{
	if (portraitWarningVisible)
		return;
	if (event.isPrimary === false)
		return;

	tryResumeBackgroundMusic(runtime);
	clearHover(runtime);
	const globalLayer = runtime.layout.getLayer(0);
	const [globalX, globalY] = globalLayer.cssPxToLayer(event.clientX, event.clientY);
	if (runtime.layout.name === "giris" && !girisIntroductionCompleted)
		return;
	if (menuButton?.containsPoint(globalX, globalY))
	{
		toggleGlobalMenu();
		return;
	}
	if (menuOpen && homeButton?.containsPoint(globalX, globalY))
	{
		restartGameFromGiris(runtime);
		return;
	}
	if (menuOpen && soundButton?.containsPoint(globalX, globalY))
	{
		toggleProjectAudio(runtime);
		return;
	}

	if (runtime.layout.name === "bilgi" || runtime.layout.name === "kaynakca")
	{
		const closeButton = runtime.objects.btn_kapat?.getFirstInstance();
		if (closeButton?.isVisible && closeButton.containsPoint(globalX, globalY))
			runtime.goToLayout("giris");
		else if (runtime.layout.name === "bilgi")
		{
			const referencesButton = runtime.objects.btn_kaynakca?.getFirstInstance();
			if (referencesButton?.isVisible && referencesButton.containsPoint(globalX, globalY))
				runtime.goToLayout("kaynakca");
		}
		return;
	}

	if (runtime.layout.name === "oyun6")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);
		const restartButton = runtime.objects.btn_yeniden?.getFirstInstance();
		if (oyun6RestartEnabled && restartButton?.containsPoint(x, y))
			restartGameFromGiris(runtime);
		return;
	}

	if (runtime.layout.name === "oyun5")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);

		if (oyun5SuccessShown)
		{
			if (oyun5NextEnabled && oyun5NextButton?.containsPoint(x, y))
				runtime.goToLayout("oyun6");
			return;
		}

		if (oyun5WrongMessage?.isVisible)
		{
			if (oyun5CloseButton?.containsPoint(x, y))
				hideOyun5WrongMessage();
			return;
		}

		beginOyun5PieceDrag(runtime, event);
		return;
	}

	if (runtime.layout.name === "oyun4")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);

		if (oyun4SuccessShown)
		{
			if (oyun4NextEnabled && oyun4NextButton?.containsPoint(x, y))
				runtime.goToLayout("oyun5");
			return;
		}

		if (oyun4WrongMessage?.isVisible)
		{
			if (oyun4CloseButton?.containsPoint(x, y))
				hideOyun4WrongMessage();
			return;
		}

		beginOyun4CardDrag(runtime, event);
		return;
	}

	if (runtime.layout.name === "oyun3")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);

		if (oyun3SuccessShown)
		{
			if (oyun3NextEnabled && oyun3NextButton?.containsPoint(x, y))
				runtime.goToLayout("oyun4");
			return;
		}

		if (oyun3WrongMessage?.isVisible)
		{
			if (oyun3CloseButton?.containsPoint(x, y))
				hideOyun3WrongMessage();
			return;
		}

		beginOyun3CardDrag(runtime, event);
		return;
	}

	if (runtime.layout.name === "oyun2")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);

		if (oyun2SuccessShown)
		{
			if (oyun2NextEnabled && oyun2NextButton?.containsPoint(x, y))
				runtime.goToLayout("oyun3");

			return;
		}

		if (oyun2WrongMessage?.isVisible)
		{
			if (oyun2CloseButton?.containsPoint(x, y))
				hideOyun2WrongMessage();

			return;
		}

		beginOyun2CardDrag(runtime, event);
		return;
	}

	if (runtime.layout.name === "oyun1")
	{
		const layer = runtime.layout.getLayer(0);
		const [x, y] = layer.cssPxToLayer(event.clientX, event.clientY);

		if (oyun1SuccessShown)
		{
			if (oyun1NextEnabled && oyun1NextButton?.containsPoint(x, y))
				runtime.goToLayout("oyun2");

			return;
		}

		if (oyun1WrongMessage?.isVisible)
		{
			if (oyun1WrongCloseButton?.containsPoint(x, y))
				hideOyun1WrongMessage();

			return;
		}

		beginOyun1CardDrag(runtime, event);
		return;
	}

	if (runtime.layout.name !== "giris")
		return;

	const inputLayer = infoOpen && infoPanel ? infoPanel.layer : runtime.layout.getLayer(0);
	const [x, y] = inputLayer.cssPxToLayer(event.clientX, event.clientY);

	// Bilgi penceresi acikken arkadaki butonlar etkilesim almaz.
	if (infoOpen)
	{
		if (!infoClosing && infoCloseButton?.containsPoint(x, y))
			closeInfoPanel();

		return;
	}

	const infoButton = runtime.objects.btn_info?.getFirstInstance();
	if (infoButton?.containsPoint(x, y))
	{
		runtime.goToLayout("bilgi");
		return;
	}

	const button = runtime.objects.btn_basla?.getFirstInstance();
	if (!button)
		return;

	if (button.containsPoint(x, y))
		runtime.goToLayout("oyun1");
}

function initializeOyun1Cards(runtime)
{
	const objectType = runtime.objects.nesne_oyun1;
	if (!objectType)
		return;

	for (const card of objectType.instances())
	{
		oyun1CardStarts.set(card.uid, {
			x: card.x,
			y: card.y
		});
	}
}

function beginOyun1CardDrag(runtime, event)
{
	if (!oyun1DragEnabled || oyun1Drag || !runtime.objects.nesne_oyun1)
		return;

	const layer = runtime.layout.getLayer(0);
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	const cards = [...runtime.objects.nesne_oyun1.instances()]
		.filter(card => !hoverGlowInstances.has(card)
			&& !oyun1PlacedCards.has(card.uid)
			&& !oyun1ReturningCardIds.has(card.uid))
		.sort((a, b) => b.zIndex - a.zIndex);

	const card = cards.find(instance => instance.containsPoint(pointerX, pointerY));
	if (!card)
		return;

	oyun1Drag = {
		card,
		pointerId: event.pointerId,
		offsetX: pointerX - card.x,
		offsetY: pointerY - card.y
	};

	card.moveToTop();
	card.opacity = 0.88;
}

function onPointerMove(runtime, event)
{
	updateHover(runtime, event);

	if (runtime.layout.name === "oyun5")
	{
		if (!oyun5Drag || event.pointerId !== oyun5Drag.pointerId)
			return;

		const layer = oyun5Drag.piece.layer;
		const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
		oyun5Drag.piece.setPosition(
			pointerX - oyun5Drag.offsetX,
			pointerY - oyun5Drag.offsetY
		);
		return;
	}

	if (runtime.layout.name === "oyun4")
	{
		if (!oyun4Drag || event.pointerId !== oyun4Drag.pointerId)
			return;

		const layer = oyun4Drag.card.layer;
		const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
		oyun4Drag.card.setPosition(
			pointerX - oyun4Drag.offsetX,
			pointerY - oyun4Drag.offsetY
		);
		return;
	}

	if (runtime.layout.name === "oyun3")
	{
		if (!oyun3Drag || event.pointerId !== oyun3Drag.pointerId)
			return;

		const layer = oyun3Drag.card.layer;
		const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
		oyun3Drag.card.setPosition(
			pointerX - oyun3Drag.offsetX,
			pointerY - oyun3Drag.offsetY
		);
		return;
	}

	if (runtime.layout.name === "oyun2")
	{
		if (!oyun2Drag || event.pointerId !== oyun2Drag.pointerId)
			return;

		const layer = oyun2Drag.card.layer;
		const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
		oyun2Drag.card.setPosition(
			pointerX - oyun2Drag.offsetX,
			pointerY - oyun2Drag.offsetY
		);
		return;
	}

	if (runtime.layout.name !== "oyun1" || !oyun1Drag || event.pointerId !== oyun1Drag.pointerId)
		return;

	const layer = oyun1Drag.card.layer;
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	oyun1Drag.card.setPosition(
		pointerX - oyun1Drag.offsetX,
		pointerY - oyun1Drag.offsetY
	);
}

function onPointerUp(runtime, event)
{
	if (runtime.layout.name === "oyun5")
	{
		if (oyun5Drag && event.pointerId === oyun5Drag.pointerId)
			finishOyun5PieceDrag(runtime);
		return;
	}

	if (runtime.layout.name === "oyun4")
	{
		if (oyun4Drag && event.pointerId === oyun4Drag.pointerId)
			finishOyun4CardDrag(runtime);
		return;
	}

	if (runtime.layout.name === "oyun3")
	{
		if (oyun3Drag && event.pointerId === oyun3Drag.pointerId)
			finishOyun3CardDrag(runtime);
		return;
	}

	if (runtime.layout.name === "oyun2")
	{
		if (oyun2Drag && event.pointerId === oyun2Drag.pointerId)
			finishOyun2CardDrag(runtime);

		return;
	}

	if (runtime.layout.name !== "oyun1" || !oyun1Drag || event.pointerId !== oyun1Drag.pointerId)
		return;

	finishOyun1CardDrag(runtime);
}

function onPointerCancel(runtime, event)
{
	clearHover(runtime);

	if (runtime.layout.name === "oyun5")
	{
		if (oyun5Drag && event.pointerId === oyun5Drag.pointerId)
		{
			returnOyun5PieceToStart(oyun5Drag.piece);
			oyun5Drag = null;
		}
		return;
	}

	if (runtime.layout.name === "oyun4")
	{
		if (oyun4Drag && event.pointerId === oyun4Drag.pointerId)
		{
			returnOyun4CardToStart(oyun4Drag.card);
			oyun4Drag = null;
		}
		return;
	}

	if (runtime.layout.name === "oyun3")
	{
		if (oyun3Drag && event.pointerId === oyun3Drag.pointerId)
		{
			returnOyun3CardToStart(oyun3Drag.card);
			oyun3Drag = null;
		}
		return;
	}

	if (runtime.layout.name === "oyun2")
	{
		if (oyun2Drag && event.pointerId === oyun2Drag.pointerId)
		{
			returnOyun2CardToStart(oyun2Drag.card);
			oyun2Drag = null;
		}

		return;
	}

	if (runtime.layout.name !== "oyun1" || !oyun1Drag || event.pointerId !== oyun1Drag.pointerId)
		return;

	returnOyun1CardToStart(oyun1Drag.card);
	oyun1Drag = null;
}

function finishOyun1CardDrag(runtime)
{
	const card = oyun1Drag.card;
	const machine = runtime.objects.makine_oyun1?.getFirstInstance();
	const target = OYUN1_CARD_TARGETS[card.animationFrame];
	card.opacity = 1;

	if (machine && target && getOyun1DropArea(machine, card.x, card.y) === target.area)
	{
		playAnswerFeedback(runtime, "dogru.webm");
		oyun1PlacedCards.add(card.uid);
		startOyun1CardDisappear(card);
		startOyun1MachineLight(0);

		if (oyun1PlacedCards.size === 3)
			showOyun1Success(runtime);
	}
	else
	{
		playAnswerFeedback(runtime, "Yanlis.webm");
		startOyun1CardReturn(card);
		startOyun1MachineLight(1);
		showOyun1WrongMessage();
	}

	oyun1Drag = null;
}

function getOyun1DropArea(machine, worldX, worldY)
{
	const imageLeft = machine.x - machine.originX * machine.width;
	const imageTop = machine.y - machine.originY * machine.height;
	const sourceX = (worldX - imageLeft) * 772 / machine.width;
	const sourceY = (worldY - imageTop) * 736 / machine.height;
	const centerX = 386;
	const centerY = 292;

	// Yalnizca makinenin ic dairesine birakilan kartlari kabul et.
	if (Math.hypot(sourceX - centerX, sourceY - centerY) > 280)
		return null;

	if (sourceY >= 310)
		return "okulda";

	return sourceX < centerX ? "ailede" : "sinifta";
}

function startOyun1CardDisappear(card)
{
	// Origin noktasini gorselin tam merkezine alirken ekrandaki merkezini
	// koru; boylece kart bir koseye dogru degil kendi ortasina dogru kuculur.
	const centerX = card.x + (0.5 - card.originX) * card.width;
	const centerY = card.y + (0.5 - card.originY) * card.height;
	card.setOrigin(0.5, 0.5);
	card.setPosition(centerX, centerY);

	oyun1DisappearingCards.push({ card });
}

function returnOyun1CardToStart(card)
{
	const start = oyun1CardStarts.get(card.uid);
	if (start)
		card.setPosition(start.x, start.y);

	card.opacity = 1;
}

function startOyun1CardReturn(card)
{
	const start = oyun1CardStarts.get(card.uid);
	if (!start)
	{
		returnOyun1CardToStart(card);
		return;
	}

	oyun1ReturningCardIds.add(card.uid);
	oyun1ReturningCards.push({ card, targetX: start.x, targetY: start.y });
}

function showOyun1WrongMessage()
{
	if (!oyun1WrongMessage)
		return;

	oyun1WrongMessage.setPosition(960, 540);
	oyun1WrongMessage.isVisible = true;
	oyun1WrongMessage.opacity = 1;
	oyun1WrongMessage.moveToTop();
	oyun1WrongMessageTime = 6;

	if (oyun1WrongCloseButton)
	{
		const [closeX, closeY] = getPopupClosePosition(oyun1WrongMessage);
		oyun1WrongCloseButton.setPosition(closeX, closeY);
		oyun1WrongCloseButton.isVisible = true;
		oyun1WrongCloseButton.opacity = 1;
		oyun1WrongCloseButton.moveToTop();
	}
}

function hideOyun1WrongMessage()
{
	oyun1WrongMessageTime = 0;

	if (oyun1WrongMessage)
	{
		oyun1WrongMessage.isVisible = false;
		oyun1WrongMessage.setPosition(1424, -194);
	}

	if (oyun1WrongCloseButton)
	{
		oyun1WrongCloseButton.isVisible = false;
		oyun1WrongCloseButton.setPosition(1986, -370);
	}
}

function beginOyun2CardDrag(runtime, event)
{
	if (!oyun2DragEnabled || oyun2Drag || oyun2Balanced || !runtime.objects.nesne_oyun2)
		return;

	const layer = runtime.layout.getLayer(0);
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	const cards = [...runtime.objects.nesne_oyun2.instances()]
		.filter(card => !hoverGlowInstances.has(card) && !oyun2ReturningCardIds.has(card.uid))
		.sort((a, b) => b.zIndex - a.zIndex);
	const card = cards.find(instance => instance.containsPoint(pointerX, pointerY));
	if (!card)
		return;

	oyun2Drag = {
		card,
		pointerId: event.pointerId,
		offsetX: pointerX - card.x,
		offsetY: pointerY - card.y
	};
	card.moveToTop();
	card.opacity = 0.88;
}

function finishOyun2CardDrag(runtime)
{
	const card = oyun2Drag.card;
	card.opacity = 1;

	if (!isOyun2CardOverEmptyPan(card))
	{
		startOyun2CardReturn(card);
		oyun2Drag = null;
		return;
	}

	if (card.animationFrame === 0)
	{
		playAnswerFeedback(runtime, "dogru.webm");
		oyun2CorrectCardInPan = card;
		balanceOyun2Scale();
		placeOyun2CardInPan(card);
		showOyun2Success(runtime);
	}
	else
	{
		playAnswerFeedback(runtime, "Yanlis.webm");
		placeOyun2CardInPan(card);
		oyun2WrongCardInPan = card;
		showOyun2WrongMessage();
	}

	oyun2Drag = null;
}

function getOyun2EmptyPanPosition()
{
	if (!oyun2Scale)
		return null;

	const left = oyun2Scale.x - oyun2Scale.originX * oyun2Scale.width;
	const top = oyun2Scale.y - oyun2Scale.originY * oyun2Scale.height;
	const pan = OYUN2_EMPTY_PAN_POSITIONS[oyun2Scale.animationFrame] ?? OYUN2_EMPTY_PAN_POSITIONS[0];
	return {
		x: left + (pan.x / pan.width) * oyun2Scale.width,
		y: top + (pan.y / pan.height) * oyun2Scale.height,
		radiusX: 140 * (oyun2ScaleTransform?.pixelScale ?? oyun2Scale.width / pan.width),
		radiusY: 115 * (oyun2ScaleTransform?.pixelScale ?? oyun2Scale.height / pan.height)
	};
}

function isOyun2CardOverEmptyPan(card)
{
	const target = getOyun2EmptyPanPosition();
	if (!target)
		return false;

	const dx = (card.x - target.x) / target.radiusX;
	const dy = (card.y - target.y) / target.radiusY;
	return dx * dx + dy * dy <= 1;
}

function placeOyun2CardInPan(card)
{
	const target = getOyun2EmptyPanPosition();
	const start = oyun2CardStarts.get(card.uid);
	if (!target || !start)
		return;

	const centerX = card.x + (0.5 - card.originX) * card.width;
	const centerY = card.y + (0.5 - card.originY) * card.height;
	card.setOrigin(0.5, 0.5);
	card.setPosition(centerX, centerY);
	// Seceneklerin 355x355 yapilmasi, kefedeki yerlesim boyutunu buyutmesin.
	card.width = OYUN2_CARD_PLACED_SIZE;
	card.height = OYUN2_CARD_PLACED_SIZE;
	card.setPosition(target.x, target.y + OYUN2_CARD_PAN_Y_OFFSET);
	// Kart zincirlerin arkasinda kalmasin; kefeye oturduktan sonra on katmana al.
	card.moveToTop();
}

function balanceOyun2Scale()
{
	oyun2Balanced = true;
	if (oyun2Scale)
	{
		oyun2Scale.stopAnimation();
		setOyun2ScaleFrame(0);
	}
}

function returnOyun2CardToStart(card)
{
	const start = oyun2CardStarts.get(card.uid);
	if (start)
	{
		card.setOrigin(start.originX, start.originY);
		card.setPosition(start.x, start.y);
		card.width = start.width;
		card.height = start.height;
	}

	card.opacity = 1;
}

function startOyun2CardReturn(card)
{
	const start = oyun2CardStarts.get(card.uid);
	if (!start)
	{
		returnOyun2CardToStart(card);
		return;
	}

	oyun2ReturningCardIds.add(card.uid);
	oyun2ReturningCards.push({
		card,
		targetX: start.x,
		targetY: start.y,
		targetWidth: start.width,
		targetHeight: start.height
	});
}

function showOyun2WrongMessage()
{
	if (oyun2WrongMessage)
	{
		oyun2WrongMessage.setPosition(960, 540);
		oyun2WrongMessage.isVisible = true;
		oyun2WrongMessage.opacity = 1;
		oyun2WrongMessage.moveToTop();
	}

	if (oyun2CloseButton && oyun2WrongMessage)
	{
		const [closeX, closeY] = getPopupClosePosition(oyun2WrongMessage);
		oyun2CloseButton.setPosition(closeX, closeY);
		oyun2CloseButton.isVisible = true;
		oyun2CloseButton.opacity = 1;
		oyun2CloseButton.moveToTop();
	}
}

function hideOyun2WrongMessage()
{
	if (oyun2WrongMessage)
	{
		oyun2WrongMessage.isVisible = false;
		oyun2WrongMessage.setPosition(1446, -183);
	}

	if (oyun2CloseButton)
	{
		oyun2CloseButton.isVisible = false;
		oyun2CloseButton.setPosition(2015, -407);
	}

	if (oyun2WrongCardInPan)
	{
		startOyun2CardReturn(oyun2WrongCardInPan);
		oyun2WrongCardInPan = null;
	}
}

function showOyun2Success(runtime)
{
	oyun2SuccessShown = true;
	hideOyun2WrongMessage();

	if (oyun2SuccessMessage)
	{
		positionSuccessMessageAboveButton(oyun2SuccessMessage, oyun2NextButton);
		oyun2SuccessMessage.isVisible = true;
		oyun2SuccessMessage.opacity = 1;
		hideObjectsBehindSuccessMessage(runtime, oyun2SuccessMessage, ["nesne_oyun2", "yonerge_oyun2"]);
		oyun2SuccessMessage.moveToTop();
	}

	if (oyun2NextButton)
	{
		oyun2NextButton.isVisible = true;
		oyun2NextButton.opacity = 1;
		oyun2NextButton.moveToTop();
	}

	collectOyun2ResultBackground(runtime, runtime.layout);
	oyun2NextEnabled = false;
	initializeGameSuccessAudio(runtime, "oyun2", "5.webm", oyun2NextButton, () =>
	{
		oyun2NextEnabled = true;
	});
}

function collectOyun2ResultBackground(runtime, layout)
{
	const seen = new Set();
	oyun2ResultBackgroundInstances = [];
	oyun2ResultOriginalOpacities = new Map();

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance)
				|| instance === oyun2SuccessMessage
				|| instance === oyun2NextButton
				|| instance === oyun2Scale
				|| instance === oyun2CorrectCardInPan)
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				oyun2ResultBackgroundInstances.push(instance);
				oyun2ResultOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function beginOyun3CardDrag(runtime, event)
{
	if (!oyun3DragEnabled || oyun3Drag || oyun3SuccessShown || !runtime.objects.nesne_oyun3)
		return;

	const layer = runtime.layout.getLayer(0);
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	const cards = [...runtime.objects.nesne_oyun3.instances()]
		.filter(card => !hoverGlowInstances.has(card) && !oyun3ReturningCardIds.has(card.uid))
		.sort((a, b) => b.zIndex - a.zIndex);
	const card = cards.find(instance => instance.containsPoint(pointerX, pointerY));
	if (!card)
		return;

	oyun3Drag = {
		card,
		pointerId: event.pointerId,
		offsetX: pointerX - card.x,
		offsetY: pointerY - card.y
	};
	card.moveToTop();
	card.opacity = 0.88;
}

function finishOyun3CardDrag(runtime)
{
	const card = oyun3Drag.card;
	card.opacity = 1;

	if (!isOyun3CardOverTarget(card))
	{
		startOyun3CardReturn(card);
		oyun3Drag = null;
		return;
	}

	placeOyun3CardInTarget(card);
	if (card.animationFrame === 0)
	{
		playAnswerFeedback(runtime, "dogru.webm");
		oyun3CorrectCardInTarget = card;
		openOyun3Lock();
		showOyun3Success(runtime);
	}
	else
	{
		playAnswerFeedback(runtime, "Yanlis.webm");
		oyun3WrongCardInTarget = card;
		showOyun3WrongMessage(runtime);
	}

	oyun3Drag = null;
}

function getOyun3TargetPosition()
{
	if (!oyun3Lock)
		return null;

	const isOpen = oyun3Lock.animationFrame === 1;
	const sourceHeight = isOpen ? 756 : 707;
	const panelCenterY = isOpen ? 587 : 538;
	const left = oyun3Lock.x - oyun3Lock.originX * oyun3Lock.width;
	const top = oyun3Lock.y - oyun3Lock.originY * oyun3Lock.height;
	return {
		x: left + (241.5 / 483) * oyun3Lock.width,
		y: top + (panelCenterY / sourceHeight) * oyun3Lock.height,
		width: (432 / 483) * oyun3Lock.width,
		height: (267 / sourceHeight) * oyun3Lock.height,
		radiusX: (215 / 483) * oyun3Lock.width,
		radiusY: (145 / sourceHeight) * oyun3Lock.height
	};
}

function isOyun3CardOverTarget(card)
{
	const target = getOyun3TargetPosition();
	if (!target)
		return false;

	const dx = (card.x - target.x) / target.radiusX;
	const dy = (card.y - target.y) / target.radiusY;
	return dx * dx + dy * dy <= 1;
}

function placeOyun3CardInTarget(card)
{
	const target = getOyun3TargetPosition();
	const start = oyun3CardStarts.get(card.uid);
	if (!target || !start)
		return;

	card.setOrigin(0.5, 0.5);
	// Kartin altin dis cercevesi, kilidin icindeki 432x267 piksellik
	// cercevenin kenarlariyla birebir ust uste gelsin.
	card.width = target.width;
	card.height = target.height;
	card.setPosition(target.x, target.y);
	card.moveToTop();
}

function openOyun3Lock()
{
	if (!oyun3Lock)
		return;

	const centerX = oyun3Lock.x;
	const bottomY = oyun3Lock.y;
	const pixelScale = Math.min(
		Math.abs(oyun3Lock.width) / 483,
		Math.abs(oyun3Lock.height) / 707
	);
	oyun3Lock.animationFrame = 1;
	oyun3Lock.setOrigin(0.5, 1);
	// Acik frame'i dogal piksel olceginde tutarak ic panelin konumunu koru.
	oyun3Lock.width = 483 * pixelScale;
	oyun3Lock.height = 756 * pixelScale;
	oyun3Lock.setPosition(centerX, bottomY);
}

function returnOyun3CardToStart(card)
{
	const start = oyun3CardStarts.get(card.uid);
	if (start)
	{
		card.setOrigin(start.originX, start.originY);
		card.setPosition(start.x, start.y);
		card.width = start.width;
		card.height = start.height;
	}
	card.opacity = 1;
}

function startOyun3CardReturn(card)
{
	const start = oyun3CardStarts.get(card.uid);
	if (!start)
	{
		returnOyun3CardToStart(card);
		return;
	}

	oyun3ReturningCardIds.add(card.uid);
	oyun3ReturningCards.push({
		card,
		targetX: start.x,
		targetY: start.y,
		targetWidth: start.width,
		targetHeight: start.height
	});
}

function showOyun3WrongMessage(runtime)
{
	if (oyun3WrongMessage)
	{
		oyun3WrongMessage.setPosition(960, 540);
		oyun3WrongMessage.isVisible = true;
		oyun3WrongMessage.opacity = 1;
		oyun3WrongMessage.moveToTop();
	}

	if (oyun3CloseButton && oyun3WrongMessage)
	{
		const [closeX, closeY] = getPopupClosePosition(oyun3WrongMessage);
		oyun3CloseButton.setPosition(closeX, closeY);
		oyun3CloseButton.isVisible = true;
		oyun3CloseButton.opacity = 1;
		oyun3CloseButton.moveToTop();
	}

	collectOyun3ResultBackground(runtime, runtime.layout, oyun3WrongMessage, oyun3CloseButton);
}

function hideOyun3WrongMessage()
{
	if (oyun3WrongMessage)
	{
		oyun3WrongMessage.isVisible = false;
		oyun3WrongMessage.setPosition(1505, -293);
	}
	if (oyun3CloseButton)
	{
		oyun3CloseButton.isVisible = false;
		oyun3CloseButton.setPosition(2054, -519);
	}

	restoreOyun3Background();
	if (oyun3WrongCardInTarget)
	{
		startOyun3CardReturn(oyun3WrongCardInTarget);
		oyun3WrongCardInTarget = null;
	}
}

function showOyun3Success(runtime)
{
	oyun3SuccessShown = true;
	if (oyun3SuccessMessage)
	{
		positionSuccessMessageAboveButton(oyun3SuccessMessage, oyun3NextButton);
		oyun3SuccessMessage.isVisible = true;
		oyun3SuccessMessage.opacity = 1;
		hideObjectsBehindSuccessMessage(runtime, oyun3SuccessMessage, ["nesne_oyun3", "yonerge_oyun3"]);
		oyun3SuccessMessage.moveToTop();
	}
	if (oyun3NextButton)
	{
		oyun3NextButton.isVisible = true;
		oyun3NextButton.opacity = 1;
		oyun3NextButton.moveToTop();
	}

	collectOyun3ResultBackground(runtime, runtime.layout, oyun3SuccessMessage, oyun3NextButton);
	oyun3NextEnabled = false;
	initializeGameSuccessAudio(runtime, "oyun3", "8.webm", oyun3NextButton, () =>
	{
		oyun3NextEnabled = true;
	});
}

function collectOyun3ResultBackground(runtime, layout, foregroundA, foregroundB)
{
	const seen = new Set();
	oyun3ResultBackgroundInstances = [];
	oyun3ResultOriginalOpacities = new Map();
	oyun3BackgroundDimmed = true;

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance)
				|| instance === foregroundA
				|| instance === foregroundB
				|| (oyun3SuccessShown && instance === oyun3Lock)
				|| (oyun3SuccessShown && instance === oyun3CorrectCardInTarget))
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				oyun3ResultBackgroundInstances.push(instance);
				oyun3ResultOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function restoreOyun3Background()
{
	for (const instance of oyun3ResultBackgroundInstances)
		instance.opacity = oyun3ResultOriginalOpacities.get(instance) ?? 1;

	oyun3BackgroundDimmed = false;
	oyun3ResultBackgroundInstances = [];
	oyun3ResultOriginalOpacities = new Map();
}

function beginOyun4CardDrag(runtime, event)
{
	if (!oyun4DragEnabled || oyun4Drag || oyun4SuccessShown || !runtime.objects.nesne_oyun4)
		return;

	const layer = runtime.layout.getLayer(0);
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	const cards = [...runtime.objects.nesne_oyun4.instances()]
		.filter(card => !hoverGlowInstances.has(card) && !oyun4ReturningCardIds.has(card.uid))
		.sort((a, b) => b.zIndex - a.zIndex);
	const card = cards.find(instance => instance.containsPoint(pointerX, pointerY));
	if (!card)
		return;

	oyun4Drag = {
		card,
		pointerId: event.pointerId,
		offsetX: pointerX - card.x,
		offsetY: pointerY - card.y
	};
	card.moveToTop();
	card.opacity = 0.88;
}

function finishOyun4CardDrag(runtime)
{
	const card = oyun4Drag.card;
	card.opacity = 1;

	if (!isOyun4CardOverTarget(card))
	{
		startOyun4CardReturn(card);
		oyun4Drag = null;
		return;
	}

	placeOyun4CardInTarget(card);
	if (card.animationFrame === 0)
	{
		playAnswerFeedback(runtime, "dogru.webm");
		oyun4CorrectCardInTarget = card;
		// Dogru cevap verildiginde iki yan cark donmeye baslar.
		// Ortadaki frame 1 carki sabit kalmaya devam eder.
		prepareGears(runtime.objects.cark_oyun4, 34, gear => gear.animationFrame !== 1);
		showOyun4Success(runtime);
	}
	else
	{
		playAnswerFeedback(runtime, "Yanlis.webm");
		oyun4WrongCardInTarget = card;
		showOyun4WrongMessage(runtime);
	}

	oyun4Drag = null;
}

function getOyun4TargetPosition()
{
	if (!oyun4TargetGear)
		return null;

	return {
		x: oyun4TargetGear.x,
		y: oyun4TargetGear.y,
		radius: Math.min(Math.abs(oyun4TargetGear.width), Math.abs(oyun4TargetGear.height)) * 0.31
	};
}

function isOyun4CardOverTarget(card)
{
	const target = getOyun4TargetPosition();
	return target
		? Math.hypot(card.x - target.x, card.y - target.y) <= target.radius
		: false;
}

function placeOyun4CardInTarget(card)
{
	const target = getOyun4TargetPosition();
	const start = oyun4CardStarts.get(card.uid);
	if (!target || !start)
		return;

	// Nesnenin layoutta ayarlanan olcusunu ve point/origin noktasini koru.
	// Yalnizca bu point'i orta carkin point noktasina tasi.
	card.setOrigin(start.originX, start.originY);
	card.width = start.width;
	card.height = start.height;
	card.setPosition(target.x, target.y);
	card.angle = 0;
	card.moveToTop();
}

function returnOyun4CardToStart(card)
{
	const start = oyun4CardStarts.get(card.uid);
	if (start)
	{
		card.setOrigin(start.originX, start.originY);
		card.setPosition(start.x, start.y);
		card.width = start.width;
		card.height = start.height;
	}
	card.angle = 0;
	card.opacity = 1;
}

function startOyun4CardReturn(card)
{
	const start = oyun4CardStarts.get(card.uid);
	if (!start)
	{
		returnOyun4CardToStart(card);
		return;
	}

	oyun4ReturningCardIds.add(card.uid);
	oyun4ReturningCards.push({
		card,
		targetX: start.x,
		targetY: start.y,
		targetWidth: start.width,
		targetHeight: start.height
	});
}

function showOyun4WrongMessage(runtime)
{
	if (oyun4WrongMessage)
	{
		oyun4WrongMessage.setPosition(960, 540);
		oyun4WrongMessage.isVisible = true;
		oyun4WrongMessage.opacity = 1;
		oyun4WrongMessage.moveToTop();
	}
	if (oyun4CloseButton && oyun4WrongMessage)
	{
		const [closeX, closeY] = getPopupClosePosition(oyun4WrongMessage);
		oyun4CloseButton.setPosition(closeX, closeY);
		oyun4CloseButton.isVisible = true;
		oyun4CloseButton.opacity = 1;
		oyun4CloseButton.moveToTop();
	}

	collectOyun4ResultBackground(runtime, runtime.layout, oyun4WrongMessage, oyun4CloseButton);
}

function hideOyun4WrongMessage()
{
	if (oyun4WrongMessage)
	{
		oyun4WrongMessage.isVisible = false;
		oyun4WrongMessage.setPosition(1576, -258);
	}
	if (oyun4CloseButton)
	{
		oyun4CloseButton.isVisible = false;
		oyun4CloseButton.setPosition(2038, -31);
	}

	restoreOyun4Background();
	if (oyun4WrongCardInTarget)
	{
		startOyun4CardReturn(oyun4WrongCardInTarget);
		oyun4WrongCardInTarget = null;
	}
}

function showOyun4Success(runtime)
{
	oyun4SuccessShown = true;
	if (oyun4SuccessMessage)
	{
		positionSuccessMessageAboveButton(oyun4SuccessMessage, oyun4NextButton);
		if (oyun4TargetGear)
		{
			// Dogru uyarisi orta carkin ustune binmesin; carkla arasinda bosluk birak.
			const targetGearTop = oyun4TargetGear.y - oyun4TargetGear.originY * oyun4TargetGear.height;
			const messageBottomOffset = (1 - oyun4SuccessMessage.originY) * oyun4SuccessMessage.height;
			const clearOfGearY = targetGearTop - 28 - messageBottomOffset;
			oyun4SuccessMessage.setPosition(
				oyun4SuccessMessage.x,
				Math.min(oyun4SuccessMessage.y, clearOfGearY)
			);
		}
		oyun4SuccessMessage.isVisible = true;
		oyun4SuccessMessage.opacity = 1;
		hideObjectsBehindSuccessMessage(runtime, oyun4SuccessMessage, ["nesne_oyun4", "yonerge_oyun4"]);
		oyun4SuccessMessage.moveToTop();
	}
	if (oyun4NextButton)
	{
		oyun4NextButton.isVisible = true;
		oyun4NextButton.opacity = 1;
		oyun4NextButton.moveToTop();
	}

	collectOyun4ResultBackground(runtime, runtime.layout, oyun4SuccessMessage, oyun4NextButton);
	oyun4NextEnabled = false;
	initializeGameSuccessAudio(runtime, "oyun4", "11.webm", oyun4NextButton, () =>
	{
		oyun4NextEnabled = true;
	});
}

function collectOyun4ResultBackground(runtime, layout, foregroundA, foregroundB)
{
	const seen = new Set();
	oyun4ResultBackgroundInstances = [];
	oyun4ResultOriginalOpacities = new Map();
	oyun4BackgroundDimmed = true;

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance)
				|| instance === foregroundA
				|| instance === foregroundB
				|| instance === oyun4CorrectCardInTarget
				|| instance === oyun4WrongCardInTarget
				|| (oyun4SuccessShown && instance === oyun4TargetGear))
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				oyun4ResultBackgroundInstances.push(instance);
				oyun4ResultOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function restoreOyun4Background()
{
	for (const instance of oyun4ResultBackgroundInstances)
		instance.opacity = oyun4ResultOriginalOpacities.get(instance) ?? 1;

	oyun4BackgroundDimmed = false;
	oyun4ResultBackgroundInstances = [];
	oyun4ResultOriginalOpacities = new Map();
}

function beginOyun5PieceDrag(runtime, event)
{
	if (!oyun5DragEnabled || oyun5Drag || oyun5SuccessShown || !runtime.objects.nesne_oyun5)
		return;

	const layer = runtime.layout.getLayer(0);
	const [pointerX, pointerY] = layer.cssPxToLayer(event.clientX, event.clientY);
	const pieces = [...runtime.objects.nesne_oyun5.instances()]
		.filter(piece => !hoverGlowInstances.has(piece)
			&& piece.animationFrame > 0
			&& !oyun5PlacedPieces.has(piece.uid)
			&& !oyun5ReturningPieceIds.has(piece.uid))
		.sort((a, b) => b.zIndex - a.zIndex);
	const piece = pieces.find(instance => instance.containsPoint(pointerX, pointerY));
	if (!piece)
		return;

	oyun5Drag = {
		piece,
		pointerId: event.pointerId,
		offsetX: pointerX - piece.x,
		offsetY: pointerY - piece.y
	};
	piece.moveToTop();
	piece.opacity = 0.88;
}

function finishOyun5PieceDrag(runtime)
{
	const piece = oyun5Drag.piece;
	const target = getOyun5PieceTarget(piece);
	piece.opacity = 1;

	if (target && isOyun5PieceNearTarget(piece, target))
	{
		playAnswerFeedback(runtime, "dogru.webm");
		placeOyun5Piece(piece, target);
		oyun5PlacedPieces.add(piece.uid);

		if (oyun5PlacedPieces.size === oyun5PieceStarts.size)
			showOyun5Success(runtime);
	}
	else
	{
		playAnswerFeedback(runtime, "Yanlis.webm");
		oyun5WrongPiece = piece;
		showOyun5WrongMessage();
	}

	oyun5Drag = null;
}

function getOyun5PieceTarget(piece)
{
	if (!oyun5Board)
		return null;

	const offset = OYUN5_PIECE_OFFSETS[piece.animationFrame];
	const start = oyun5PieceStarts.get(piece.uid);
	if (!offset || !start)
		return null;

	const boardLeft = oyun5Board.x - oyun5Board.originX * oyun5Board.width;
	const boardTop = oyun5Board.y - oyun5Board.originY * oyun5Board.height;
	const scaleX = oyun5Board.width / 782;
	const scaleY = oyun5Board.height / 528;
	const width = offset.width * scaleX;
	const height = offset.height * scaleY;
	return {
		x: boardLeft + offset.x * scaleX + start.originX * width,
		y: boardTop + offset.y * scaleY + start.originY * height,
		width,
		height
	};
}

function isOyun5PieceNearTarget(piece, target)
{
	const dx = (piece.x - target.x) / Math.max(80, target.width * 0.32);
	const dy = (piece.y - target.y) / Math.max(70, target.height * 0.32);
	return dx * dx + dy * dy <= 1;
}

function placeOyun5Piece(piece, target)
{
	const start = oyun5PieceStarts.get(piece.uid);
	if (!start)
		return;

	piece.setOrigin(start.originX, start.originY);
	piece.width = target.width;
	piece.height = target.height;
	piece.setPosition(target.x, target.y);
	piece.opacity = 1;
	piece.moveToTop();
}

function returnOyun5PieceToStart(piece)
{
	const start = oyun5PieceStarts.get(piece.uid);
	if (start)
	{
		piece.setOrigin(start.originX, start.originY);
		piece.setPosition(start.x, start.y);
		piece.width = start.width;
		piece.height = start.height;
	}
	piece.opacity = 1;
}

function startOyun5PieceReturn(piece)
{
	const start = oyun5PieceStarts.get(piece.uid);
	if (!start)
	{
		returnOyun5PieceToStart(piece);
		return;
	}

	oyun5ReturningPieceIds.add(piece.uid);
	oyun5ReturningPieces.push({
		piece,
		targetX: start.x,
		targetY: start.y,
		targetWidth: start.width,
		targetHeight: start.height
	});
}

function showOyun5WrongMessage()
{
	if (oyun5WrongMessage)
	{
		oyun5WrongMessage.setPosition(960, 540);
		oyun5WrongMessage.isVisible = true;
		oyun5WrongMessage.opacity = 1;
		oyun5WrongMessage.moveToTop();
	}
	if (oyun5CloseButton && oyun5WrongMessage)
	{
		const [closeX, closeY] = getPopupClosePosition(oyun5WrongMessage);
		oyun5CloseButton.setPosition(closeX, closeY);
		oyun5CloseButton.isVisible = true;
		oyun5CloseButton.opacity = 1;
		oyun5CloseButton.moveToTop();
	}
}

function hideOyun5WrongMessage()
{
	if (oyun5WrongMessage)
	{
		oyun5WrongMessage.isVisible = false;
		oyun5WrongMessage.setPosition(1370, -244);
	}
	if (oyun5CloseButton)
	{
		oyun5CloseButton.isVisible = false;
		oyun5CloseButton.setPosition(1984, -408);
	}
	if (oyun5WrongPiece)
	{
		startOyun5PieceReturn(oyun5WrongPiece);
		oyun5WrongPiece = null;
	}
}

function showOyun5Success(runtime)
{
	oyun5SuccessShown = true;
	if (oyun5SuccessMessage)
	{
		if (oyun5Board)
		{
			// Dogru uyarisi tamamlanan yapbozun altindaki bos alanda ortalansin.
			const boardCenterX = oyun5Board.x + (0.5 - oyun5Board.originX) * oyun5Board.width;
			const boardBottom = oyun5Board.y + (1 - oyun5Board.originY) * oyun5Board.height;
			const messageX = boardCenterX + (oyun5SuccessMessage.originX - 0.5) * oyun5SuccessMessage.width;
			const messageY = boardBottom + 24 + oyun5SuccessMessage.originY * oyun5SuccessMessage.height;
			oyun5SuccessMessage.setPosition(messageX, messageY);
		}
		else
		{
			positionSuccessMessageAboveButton(oyun5SuccessMessage, oyun5NextButton);
		}
		oyun5SuccessMessage.isVisible = true;
		oyun5SuccessMessage.opacity = 1;
		// Onceki yonergeyi kaldir, ancak tamamlanan yapbozu kesinlikle gizleme.
		hideObjectsBehindSuccessMessage(runtime, oyun5SuccessMessage, ["yonerge_oyun5"]);
		oyun5SuccessMessage.moveToTop();
	}
	if (oyun5NextButton)
	{
		oyun5NextButton.isVisible = true;
		oyun5NextButton.opacity = 1;
		oyun5NextButton.moveToTop();
	}

	collectOyun5ResultBackground(runtime, runtime.layout);
	oyun5NextEnabled = false;
	initializeGameSuccessAudio(runtime, "oyun5", "13.webm", oyun5NextButton, () =>
	{
		oyun5NextEnabled = true;
	});
}

function collectOyun5ResultBackground(runtime, layout)
{
	const seen = new Set();
	oyun5ResultBackgroundInstances = [];
	oyun5ResultOriginalOpacities = new Map();

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance)
				|| instance === oyun5SuccessMessage
				|| instance === oyun5NextButton
				|| instance === oyun5Board
				|| oyun5PlacedPieces.has(instance.uid))
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				oyun5ResultBackgroundInstances.push(instance);
				oyun5ResultOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function openInfoPanel()
{
	if (!infoPanel)
		return;

	infoOpen = true;
	infoClosing = false;
	infoPanel.x = 960;
	infoPanel.y = -infoPanel.height * 0.55;
	infoPanel.isVisible = true;
	infoPanel.moveToTop();

	if (infoCloseButton)
	{
		infoCloseButton.isVisible = true;
		infoCloseButton.moveToTop();
		updateInfoCloseButtonPosition();
	}
}

function closeInfoPanel()
{
	if (infoOpen)
		infoClosing = true;
}

function getInfoCloseButtonPosition()
{
	if (!infoPanel)
		return [0, 0];

	return getPopupClosePosition(infoPanel);
}

function getPopupClosePosition(panel)
{
	const right = panel.x + (1 - panel.originX) * panel.width;
	const top = panel.y - panel.originY * panel.height;
	// Kapat dugmesi pencerenin sag kenarinin disinda, ust koseyle hizali durur.
	return [right + 46, top + 36];
}

function positionSuccessMessageAboveButton(message, button)
{
	if (!button)
	{
		message.setPosition(960, 540);
		return;
	}

	const gap = 24;
	const buttonRight = button.x + (1 - button.originX) * button.width;
	const buttonTop = button.y - button.originY * button.height;
	const messageX = buttonRight - (1 - message.originX) * message.width;
	const messageY = buttonTop - gap - (1 - message.originY) * message.height;
	message.setPosition(messageX, messageY);
}

function hideObjectsBehindSuccessMessage(runtime, message, objectNames)
{
	const messageBounds = getInstanceBounds(message);
	for (const objectName of objectNames)
	{
		const objectType = runtime.objects[objectName];
		if (!objectType || typeof objectType.instances !== "function")
			continue;

		for (const instance of objectType.instances())
		{
			if (instance === message || !instance.isVisible || hoverGlowInstances.has(instance))
				continue;
			// Basari ekrani acildiginda onceki tum yonergeler kaldirilir.
			// Oyun nesnelerinde ise yalnizca pencerenin arkasinda kalanlar gizlenir.
			if (objectName.startsWith("yonerge_"))
			{
				instance.isVisible = false;
				continue;
			}
			if (boundsIntersect(messageBounds, getInstanceBounds(instance)))
				instance.isVisible = false;
		}
	}
}

function getInstanceBounds(instance)
{
	const x1 = instance.x - instance.originX * instance.width;
	const y1 = instance.y - instance.originY * instance.height;
	const x2 = x1 + instance.width;
	const y2 = y1 + instance.height;
	return {
		left: Math.min(x1, x2),
		top: Math.min(y1, y2),
		right: Math.max(x1, x2),
		bottom: Math.max(y1, y2)
	};
}

function boundsIntersect(a, b)
{
	return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function updateInfoCloseButtonPosition()
{
	if (!infoCloseButton)
		return;

	const [closeX, closeY] = getInfoCloseButtonPosition();
	infoCloseButton.setPosition(closeX, closeY);
}

function tick(runtime)
{
	const dt = runtime.dt;

	for (const gear of rotatingGears)
		gear.instance.angle += gear.speed * dt;

	if (runtime.layout.name === "giris")
	{
		lampTime += dt;
		animateInfoPanel(dt);
	}
	else if (runtime.layout.name === "oyun1")
	{
		animateOyun1Lamps(runtime, dt);
		animateOyun1DisappearingCards(dt);
		animateOyun1ReturningCards(dt);
		animateOyun1WrongMessage(dt);
		animateOyun1MachineLight(dt);

		animateOyun1ResultBackground(dt);
	}
	else if (runtime.layout.name === "oyun2")
	{
		animateOyun2Scale(dt);
		animateOyun2ReturningCards(dt);
		animateOyun2ResultBackground(dt);
	}
	else if (runtime.layout.name === "oyun3")
	{
		animateOyun3ReturningCards(dt);
		animateOyun3ResultBackground(dt);
	}
	else if (runtime.layout.name === "oyun4")
	{
		animateOyun4ReturningCards(dt);
		animateOyun4ResultBackground(dt);
	}
	else if (runtime.layout.name === "oyun5")
	{
		animateOyun5ReturningPieces(dt);
		animateOyun5ResultBackground(dt);
	}

	animateHoverEffect(runtime);
}

function animateOyun5ReturningPieces(dt)
{
	const easing = 1 - Math.exp(-10 * dt);
	for (let i = oyun5ReturningPieces.length - 1; i >= 0; i--)
	{
		const returning = oyun5ReturningPieces[i];
		const piece = returning.piece;
		piece.x += (returning.targetX - piece.x) * easing;
		piece.y += (returning.targetY - piece.y) * easing;
		piece.width += (returning.targetWidth - piece.width) * easing;
		piece.height += (returning.targetHeight - piece.height) * easing;

		if (Math.hypot(piece.x - returning.targetX, piece.y - returning.targetY) < 1)
		{
			returnOyun5PieceToStart(piece);
			oyun5ReturningPieceIds.delete(piece.uid);
			oyun5ReturningPieces.splice(i, 1);
		}
	}
}

function animateOyun5ResultBackground(dt)
{
	if (!oyun5SuccessShown)
		return;

	const easing = 1 - Math.exp(-8 * dt);
	for (const instance of oyun5ResultBackgroundInstances)
	{
		const originalOpacity = oyun5ResultOriginalOpacities.get(instance) ?? 1;
		instance.opacity += (originalOpacity * 0.45 - instance.opacity) * easing;
	}
}

function animateOyun4ReturningCards(dt)
{
	const easing = 1 - Math.exp(-10 * dt);
	for (let i = oyun4ReturningCards.length - 1; i >= 0; i--)
	{
		const returning = oyun4ReturningCards[i];
		const card = returning.card;
		card.x += (returning.targetX - card.x) * easing;
		card.y += (returning.targetY - card.y) * easing;
		card.width += (returning.targetWidth - card.width) * easing;
		card.height += (returning.targetHeight - card.height) * easing;

		if (Math.hypot(card.x - returning.targetX, card.y - returning.targetY) < 1)
		{
			returnOyun4CardToStart(card);
			oyun4ReturningCardIds.delete(card.uid);
			oyun4ReturningCards.splice(i, 1);
		}
	}
}

function animateOyun4ResultBackground(dt)
{
	if (!oyun4BackgroundDimmed)
		return;

	const easing = 1 - Math.exp(-8 * dt);
	for (const instance of oyun4ResultBackgroundInstances)
	{
		const originalOpacity = oyun4ResultOriginalOpacities.get(instance) ?? 1;
		instance.opacity += (originalOpacity * 0.45 - instance.opacity) * easing;
	}
}

function animateOyun3ReturningCards(dt)
{
	const easing = 1 - Math.exp(-10 * dt);
	for (let i = oyun3ReturningCards.length - 1; i >= 0; i--)
	{
		const returning = oyun3ReturningCards[i];
		const card = returning.card;
		card.x += (returning.targetX - card.x) * easing;
		card.y += (returning.targetY - card.y) * easing;
		card.width += (returning.targetWidth - card.width) * easing;
		card.height += (returning.targetHeight - card.height) * easing;

		if (Math.hypot(card.x - returning.targetX, card.y - returning.targetY) < 1)
		{
			returnOyun3CardToStart(card);
			oyun3ReturningCardIds.delete(card.uid);
			oyun3ReturningCards.splice(i, 1);
		}
	}
}

function animateOyun3ResultBackground(dt)
{
	if (!oyun3BackgroundDimmed)
		return;

	const easing = 1 - Math.exp(-8 * dt);
	for (const instance of oyun3ResultBackgroundInstances)
	{
		const originalOpacity = oyun3ResultOriginalOpacities.get(instance) ?? 1;
		instance.opacity += (originalOpacity * 0.45 - instance.opacity) * easing;
	}
}

function animateOyun2Scale(dt)
{
	if (!oyun2Scale || oyun2Balanced)
		return;

	oyun2ScaleFrameTime += dt;
	if (oyun2ScaleFrameTime < 0.38)
		return;

	oyun2ScaleFrameTime %= 0.38;
	oyun2ScaleFrameIndex = (oyun2ScaleFrameIndex + 1) % OYUN2_UNBALANCED_FRAMES.length;
	setOyun2ScaleFrame(OYUN2_UNBALANCED_FRAMES[oyun2ScaleFrameIndex]);
}

function setOyun2ScaleFrame(frame)
{
	if (!oyun2Scale)
		return;

	oyun2Scale.animationFrame = frame;

	// Frame kaynaklarinin boyutlari farkli olsa da terazinin ekrandaki
	// piksel olcegi sabit kalsin. Alt tabani ayni merkez ve taban cizgisine
	// sabitleyerek yalnizca kollarin ve kefelerin hareket etmesini sagla.
	if (oyun2ScaleTransform)
	{
		const frameInfo = OYUN2_EMPTY_PAN_POSITIONS[frame] ?? OYUN2_EMPTY_PAN_POSITIONS[0];
		const width = frameInfo.width * oyun2ScaleTransform.pixelScale;
		const height = frameInfo.height * oyun2ScaleTransform.pixelScale;
		const x = oyun2ScaleTransform.baseCenterX
			+ (oyun2ScaleTransform.originX * frameInfo.width - frameInfo.baseCenterX)
			* oyun2ScaleTransform.pixelScale;
		const imageTop = oyun2ScaleTransform.baseBottomY
			- frameInfo.baseBottomY * oyun2ScaleTransform.pixelScale;
		const y = imageTop + oyun2ScaleTransform.originY * height;

		oyun2Scale.setOrigin(oyun2ScaleTransform.originX, oyun2ScaleTransform.originY);
		oyun2Scale.width = width;
		oyun2Scale.height = height;
		oyun2Scale.setPosition(x, y);
	}

	if (oyun2WrongCardInPan)
	{
		const target = getOyun2EmptyPanPosition();
		if (target)
			oyun2WrongCardInPan.setPosition(target.x, target.y + OYUN2_CARD_PAN_Y_OFFSET);
	}
}

function animateOyun2ReturningCards(dt)
{
	const easing = 1 - Math.exp(-10 * dt);

	for (let i = oyun2ReturningCards.length - 1; i >= 0; i--)
	{
		const returning = oyun2ReturningCards[i];
		const card = returning.card;
		card.x += (returning.targetX - card.x) * easing;
		card.y += (returning.targetY - card.y) * easing;
		card.width += (returning.targetWidth - card.width) * easing;
		card.height += (returning.targetHeight - card.height) * easing;

		if (Math.hypot(card.x - returning.targetX, card.y - returning.targetY) < 1)
		{
			returnOyun2CardToStart(card);
			oyun2ReturningCardIds.delete(card.uid);
			oyun2ReturningCards.splice(i, 1);
		}
	}
}

function animateOyun2ResultBackground(dt)
{
	if (!oyun2SuccessShown)
		return;

	const easing = 1 - Math.exp(-8 * dt);
	for (const instance of oyun2ResultBackgroundInstances)
	{
		const originalOpacity = oyun2ResultOriginalOpacities.get(instance) ?? 1;
		instance.opacity += (originalOpacity * 0.45 - instance.opacity) * easing;
	}
}

function animateOyun1DisappearingCards(dt)
{
	for (let i = oyun1DisappearingCards.length - 1; i >= 0; i--)
	{
		const card = oyun1DisappearingCards[i].card;
		const scale = Math.exp(-7 * dt);
		card.width *= scale;
		card.height *= scale;
		card.opacity = Math.max(0, card.opacity - 3.5 * dt);

		if (card.width < 3 || card.height < 3 || card.opacity <= 0.02)
		{
			card.isVisible = false;
			card.opacity = 0;
			oyun1DisappearingCards.splice(i, 1);
		}
	}
}

function animateOyun1ReturningCards(dt)
{
	const easing = 1 - Math.exp(-10 * dt);

	for (let i = oyun1ReturningCards.length - 1; i >= 0; i--)
	{
		const returning = oyun1ReturningCards[i];
		const card = returning.card;
		card.x += (returning.targetX - card.x) * easing;
		card.y += (returning.targetY - card.y) * easing;

		if (Math.hypot(card.x - returning.targetX, card.y - returning.targetY) < 1)
		{
			card.setPosition(returning.targetX, returning.targetY);
			card.opacity = 1;
			oyun1ReturningCardIds.delete(card.uid);
			oyun1ReturningCards.splice(i, 1);
		}
	}

}

function animateOyun1WrongMessage(dt)
{
	if (!oyun1WrongMessage?.isVisible || oyun1WrongMessageTime <= 0)
		return;

	oyun1WrongMessageTime = Math.max(0, oyun1WrongMessageTime - dt);
	if (oyun1WrongMessageTime === 0)
		hideOyun1WrongMessage();
}

function showOyun1Success(runtime)
{
	oyun1SuccessShown = true;

	if (oyun1WrongMessage)
		hideOyun1WrongMessage();

	if (oyun1SuccessMessage)
	{
		positionSuccessMessageAboveButton(oyun1SuccessMessage, oyun1NextButton);
		oyun1SuccessMessage.isVisible = true;
		oyun1SuccessMessage.opacity = 1;
		hideObjectsBehindSuccessMessage(runtime, oyun1SuccessMessage, ["nesne_oyun1", "yonerge_oyun1"]);
		oyun1SuccessMessage.moveToTop();
	}

	if (oyun1NextButton)
	{
		oyun1NextButton.isVisible = true;
		oyun1NextButton.opacity = 1;
		oyun1NextButton.moveToTop();
	}

	collectOyun1ResultBackground(runtime, runtime.layout);
	initializeOyun1SuccessAudio(runtime);
}

function collectOyun1ResultBackground(runtime, layout)
{
	const seen = new Set();
	const machine = runtime.objects.makine_oyun1?.getFirstInstance() ?? null;
	const gears = new Set(runtime.objects.cark ? [...runtime.objects.cark.instances()] : []);
	oyun1ResultBackgroundInstances = [];
	oyun1ResultOriginalOpacities = new Map();

	for (const objectClass of Object.values(runtime.objects))
	{
		if (typeof objectClass?.instances !== "function")
			continue;

		for (const instance of objectClass.instances())
		{
			if (seen.has(instance)
				|| instance === oyun1SuccessMessage
				|| instance === oyun1NextButton
				|| instance === machine
				|| gears.has(instance))
				continue;

			seen.add(instance);
			if (instance.layout === layout && typeof instance.opacity === "number")
			{
				oyun1ResultBackgroundInstances.push(instance);
				oyun1ResultOriginalOpacities.set(instance, instance.opacity);
			}
		}
	}
}

function animateOyun1ResultBackground(dt)
{
	if (!oyun1SuccessShown)
		return;

	const easing = 1 - Math.exp(-8 * dt);
	for (const instance of oyun1ResultBackgroundInstances)
	{
		const originalOpacity = oyun1ResultOriginalOpacities.get(instance) ?? 1;
		instance.opacity += (originalOpacity * 0.45 - instance.opacity) * easing;
	}
}

function animateInfoPanel(dt)
{
	if (!infoOpen || !infoPanel)
		return;

	const targetY = infoClosing ? -infoPanel.height * 0.55 : 540;
	const easing = 1 - Math.exp(-12 * dt);
	infoPanel.y += (targetY - infoPanel.y) * easing;
	updateInfoCloseButtonPosition();

	for (const instance of backgroundInstances)
	{
		const originalOpacity = backgroundOriginalOpacities.get(instance) ?? 1;
		const targetOpacity = infoClosing ? originalOpacity : originalOpacity * 0.5;
		instance.opacity += (targetOpacity - instance.opacity) * easing;
	}

	if (infoClosing && Math.abs(infoPanel.y - targetY) < 1)
	{
		infoPanel.y = targetY;
		infoPanel.isVisible = false;
		if (infoCloseButton)
			infoCloseButton.isVisible = false;

		for (const instance of backgroundInstances)
			instance.opacity = backgroundOriginalOpacities.get(instance) ?? 1;

		infoOpen = false;
		infoClosing = false;
	}
}

function animateOyun1Lamps(runtime, dt)
{
	const machine = runtime.objects.makine_oyun1?.getFirstInstance();
	if (!machine)
		return;

	oyun1LampTime += dt;
	if (oyun1LampTime < 0.28)
		return;

	oyun1LampTime -= 0.28;

	// 0: gri, 1: yesil, 2: pembe, 3: mavi.
	// Gri kareleri araya koymak belirgin bir yanip-sonme etkisi verir.
	const frameSequence = [0, 1, 0, 2, 0, 3];
	oyun1LampStep = (oyun1LampStep + 1) % frameSequence.length;

	// Karelerin kaynak origin degerleri farkli olsa da makinenin ekrandaki
	// sol-ust konumunu koru; boylece lamba degisiminde makine titremez.
	const left = machine.x - machine.originX * machine.width;
	const top = machine.y - machine.originY * machine.height;
	machine.animationFrame = frameSequence[oyun1LampStep];
	machine.x = left + machine.originX * machine.width;
	machine.y = top + machine.originY * machine.height;
}

function drawMachineLamps(renderer, machine)
{
	if (infoOpen)
		return;

	const sourceWidth = 773;
	const sourceHeight = 737;
	const scaleX = machine.width / sourceWidth;
	const scaleY = machine.height / sourceHeight;
	const lampScale = (Math.abs(scaleX) + Math.abs(scaleY)) / 2;
	const imageLeft = machine.x - machine.originX * machine.width;
	const imageTop = machine.y - machine.originY * machine.height;

	renderer.setAlphaBlendMode();
	renderer.setColorFillMode();

	for (let i = 0; i < MACHINE_LAMP_POSITIONS.length; i++)
	{
		const [sourceX, sourceY] = MACHINE_LAMP_POSITIONS[i];
		const x = imageLeft + sourceX * scaleX;
		const y = imageTop + sourceY * scaleY;
		const color = LAMP_COLORS[i % LAMP_COLORS.length];

		// Her lambaya farkli faz vererek ayni anda yanmalarini engelle.
		const wave = Math.sin(lampTime * 5.2 + i * 1.31);
		const brightness = wave > -0.15 ? 0.35 + Math.max(0, wave) * 0.65 : 0.08;

		drawGlowCircle(renderer, x, y, 17 * lampScale, color, brightness * 0.18);
		drawGlowCircle(renderer, x, y, 13 * lampScale, color, brightness * 0.44);
		drawGlowCircle(renderer, x, y, 9.5 * lampScale, color, brightness);
		drawGlowCircle(renderer, x - 2.7 * scaleX, y - 2.7 * scaleY, 2.8 * lampScale, [1, 1, 1], brightness * 0.90);
	}
}

function drawGlowCircle(renderer, x, y, radius, color, alpha)
{
	const points = [];
	const sideCount = 20;

	for (let i = 0; i < sideCount; i++)
	{
		const angle = i * Math.PI * 2 / sideCount;
		points.push(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
	}

	// Renderer premultiplied alpha kullandigi icin RGB de alpha ile carpilir.
	renderer.setColorRgba(color[0] * alpha, color[1] * alpha, color[2] * alpha, alpha);
	renderer.convexPoly(points);
}

