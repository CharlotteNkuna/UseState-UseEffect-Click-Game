import React from "react";

export default function Shop({coins,upgradeCost, onUpgrade}){
    const canUpgrade = coins >= upgradeCost;
    const upgradeSound = new Audio("src/sound/winner-game-sound-404167.mp3"); // for sound when you upgrade= sound object

    return(
        <>
        <div className="d-flex flex-column align-items-center mb-4">
            <button onClick={onUpgrade}
             disabled={!canUpgrade }
             className={`btn ${canUpgrade? 'btn-success' : 'btn-secondary'} btn-md md-2`}
             >
                Upgrade ⬆ (Cost: {upgradeCost} 🪙)</button>

                {!canUpgrade && <small className="text-warning">
                    You need {upgradeCost - coins} more coins!</small>}
        </div>
        </>
    )
}