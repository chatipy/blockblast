package com.siteliv.gameblockblast;

import android.app.Activity;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.TextView;

import androidx.annotation.NonNull;

import com.getcapacitor.Bridge;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.PluginMethod;
import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdLoader;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.nativead.NativeAd;
import com.google.android.gms.ads.nativead.NativeAdView;

@CapacitorPlugin(name = "NativeAdvancedAd")
public class NativeAdvancedAdPlugin extends Plugin {
    private FrameLayout container;
    private NativeAd currentNativeAd;
    private boolean adsInitialized = false;

    @PluginMethod
    public void show(PluginCall call) {
        final String adUnitId = call.getString("adUnitId");
        if (adUnitId == null || adUnitId.isEmpty()) {
            call.reject("adUnitId is required");
            return;
        }

        final Integer heightDp = call.getInt("heightDp", 110);

        Activity activity = getActivity();
        activity.runOnUiThread(() -> {
            try {
                ensureContainer(heightDp);
                loadNativeAd(adUnitId, call);
            } catch (Exception e) {
                call.reject("Failed to show native ad", e);
            }
        });
    }

    @PluginMethod
    public void hide(PluginCall call) {
        Activity activity = getActivity();
        activity.runOnUiThread(() -> {
            try {
                removeAdView();
                call.resolve();
            } catch (Exception e) {
                call.reject("Failed to hide native ad", e);
            }
        });
    }

    private void ensureContainer(int heightDp) {
        Bridge bridge = getBridge();
        View webView = bridge.getWebView();

        if (container == null) {
            container = new FrameLayout(getContext());
            container.setClickable(false);
            container.setFocusable(false);

            ViewGroup parent = (ViewGroup) webView.getParent();
            FrameLayout.LayoutParams params = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                dpToPx(heightDp)
            );
            params.gravity = Gravity.BOTTOM;
            container.setLayoutParams(params);
            parent.addView(container);
        } else {
            ViewGroup.LayoutParams lp = container.getLayoutParams();
            if (lp != null) {
                lp.height = dpToPx(heightDp);
                container.setLayoutParams(lp);
            }
        }

        container.setVisibility(View.VISIBLE);
    }

    private void loadNativeAd(@NonNull String adUnitId, PluginCall call) {
        removeAdView();

        if (!adsInitialized) {
            MobileAds.initialize(getContext());
            adsInitialized = true;
        }

        AdLoader adLoader = new AdLoader.Builder(getContext(), adUnitId)
            .forNativeAd(nativeAd -> {
                destroyCurrentNativeAd();
                currentNativeAd = nativeAd;

                LayoutInflater inflater = LayoutInflater.from(getContext());
                NativeAdView adView = (NativeAdView) inflater.inflate(R.layout.native_ad_small, null);

                populateNativeAdView(nativeAd, adView);
                container.removeAllViews();
                container.addView(adView);

                JSObject ret = new JSObject();
                ret.put("loaded", true);
                call.resolve(ret);
            })
            .withAdListener(new AdListener() {
                @Override
                public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                    JSObject ret = new JSObject();
                    ret.put("loaded", false);
                    ret.put("errorCode", loadAdError.getCode());
                    ret.put("message", loadAdError.getMessage());
                    call.resolve(ret);
                }
            })
            .build();

        adLoader.loadAd(new AdRequest.Builder().build());
    }

    private void populateNativeAdView(NativeAd nativeAd, NativeAdView adView) {
        TextView headlineView = adView.findViewById(R.id.ad_headline);
        TextView bodyView = adView.findViewById(R.id.ad_body);
        Button ctaView = adView.findViewById(R.id.ad_call_to_action);
        ImageView iconView = adView.findViewById(R.id.ad_app_icon);

        adView.setHeadlineView(headlineView);
        adView.setBodyView(bodyView);
        adView.setCallToActionView(ctaView);
        adView.setIconView(iconView);

        headlineView.setText(nativeAd.getHeadline());

        if (nativeAd.getBody() == null) {
            bodyView.setVisibility(View.GONE);
        } else {
            bodyView.setVisibility(View.VISIBLE);
            bodyView.setText(nativeAd.getBody());
        }

        if (nativeAd.getCallToAction() == null) {
            ctaView.setVisibility(View.GONE);
        } else {
            ctaView.setVisibility(View.VISIBLE);
            ctaView.setText(nativeAd.getCallToAction());
        }

        if (nativeAd.getIcon() == null) {
            iconView.setVisibility(View.GONE);
        } else {
            iconView.setVisibility(View.VISIBLE);
            iconView.setImageDrawable(nativeAd.getIcon().getDrawable());
        }

        adView.setNativeAd(nativeAd);
    }

    private void removeAdView() {
        if (container != null) {
            container.removeAllViews();
            container.setVisibility(View.GONE);
        }
        destroyCurrentNativeAd();
    }

    private void destroyCurrentNativeAd() {
        if (currentNativeAd != null) {
            currentNativeAd.destroy();
            currentNativeAd = null;
        }
    }

    private int dpToPx(int dp) {
        return (int) TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP,
            dp,
            getContext().getResources().getDisplayMetrics()
        );
    }
}
