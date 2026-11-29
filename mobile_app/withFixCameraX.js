const {
  withGradleProperties,
  withProjectBuildGradle,
} = require('@expo/config-plugins');

function setGradleProperty(properties, key, value) {
  const existing = properties.find(
    (item) => item.type === 'property' && item.key === key
  );
  if (existing) {
    existing.value = String(value);
  } else {
    properties.push({ type: 'property', key, value: String(value) });
  }
}

module.exports = function withFixCameraX(config) {
  config = withGradleProperties(config, (cfg) => {
    setGradleProperty(cfg.modResults, 'android.minSdkVersion', '26');
    setGradleProperty(cfg.modResults, 'android.compileSdkVersion', '34');
    setGradleProperty(cfg.modResults, 'android.targetSdkVersion', '34');
    setGradleProperty(cfg.modResults, 'android.buildToolsVersion', '34.0.0');
    return cfg;
  });

  config = withProjectBuildGradle(config, (cfg) => {
    const contents = cfg.modResults.contents;

    if (!contents.includes("details.requested.group == 'androidx.camera'")) {
      cfg.modResults.contents += `
ext {
    minSdkVersion = 26
    compileSdkVersion = 34
    targetSdkVersion = 34
    buildToolsVersion = "34.0.0"
    VisionCameraFaceDetector_minSdkVersion = 26
    VisionCameraFaceDetector_compileSdkVersion = 34
    VisionCameraFaceDetector_targetSdkVersion = 34
    VisionCameraFaceDetector_buildToolsVersion = "34.0.0"
    VisionCameraFaceDetector_kotlinVersion = "1.9.24"
}

allprojects {
    configurations.all {
        resolutionStrategy.eachDependency { details ->
            if (details.requested.group == 'androidx.camera') {
                details.useVersion '1.5.0-alpha01'
            }
        }
    }
}
`;
    }
    return cfg;
  });

  return config;
};
