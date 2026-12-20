// Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
// Cargo: wbs-inserts = { git = "https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core" }, serde_json = "1"
//! A microphone that hears only the loudspeaker: the M705E learns the room and takes the echo out.
use serde_json::json;
use wbs_inserts::Insert;

fn main() {
    let mut echo_canceller = Insert::new("AEC-1").unwrap().dsp; // the M705E; "CTC-1" is the M705C
    echo_canceller.set(json!({"tail_ms": 100.0, "suppress_db": 0.0}).as_object().unwrap()).unwrap();
    let mut noise_state = 7u32; // noise for the far end
    let far: Vec<f32> = (0..48000 * 4)
        .map(|_| {
            noise_state ^= noise_state << 13;
            noise_state ^= noise_state >> 17;
            noise_state ^= noise_state << 5;
            (noise_state as f32 / u32::MAX as f32 - 0.5) * 0.6
        })
        .collect();
    for block_start in (480..far.len()).step_by(480) {
        let key = &far[block_start..][..480];
        // 3 milliseconds late, 6 decibels down
        let mut microphone: Vec<f32> = far[block_start - 144..][..480].iter().map(|sample| sample * 0.5).collect();
        echo_canceller.process_keyed(48000, &mut [&mut microphone], &[key]);
    }
    println!("the echo is {} dB down", echo_canceller.meters()["erle_db"]);
    assert_eq!(echo_canceller.meters()["cancel20"], true);
}
