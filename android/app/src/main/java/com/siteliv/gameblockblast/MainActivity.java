package com.siteliv.gameblockblast;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
	@Override
	public void onCreate(Bundle savedInstanceState) {
		registerPlugin(NativeAdvancedAdPlugin.class);
		super.onCreate(savedInstanceState);
	}
}
