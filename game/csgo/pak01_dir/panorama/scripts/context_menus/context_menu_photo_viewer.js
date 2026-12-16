"use strict";
/// <reference path="../csgo.d.ts" />
var PhotoViewerContextMenu;
(function (PhotoViewerContextMenu) {
    function Init() {
        const elPanel = $.GetContextPanel();
        const strSrc = elPanel.GetAttributeString('src', '');
        const elImage = elPanel.FindChildTraverse('id-photo-viewer-image');
        if (strSrc === '' || !elImage) {
            return;
        }
        elImage.SetImageFromFile(strSrc);
        const strPetKey = elPanel.GetAttributeString('petkey', '');
        const strFileName = elPanel.GetAttributeString('filename', '');
        const bFile = strPetKey !== '' && strFileName !== '';
        const elCopyBtn = elPanel.FindChildInLayoutFile('photo-viewer-copy');
        elCopyBtn.visible = bFile;
        elCopyBtn.SetPanelEvent('onmouseover', () => { UiToolkitAPI.ShowTextTooltip('photo-viewer-copy', '#pet_photo_viewer_copy'); });
        elCopyBtn.SetPanelEvent('onmouseout', () => { UiToolkitAPI.HideTextTooltip(); });
        elCopyBtn.SetPanelEvent('onactivate', () => { GameInterfaceAPI.CopyPetPhotoToClipboard(strPetKey, strFileName); });
        const elOpenBtn = elPanel.FindChildInLayoutFile('photo-viewer-open');
        elOpenBtn.visible = bFile;
        elOpenBtn.SetPanelEvent('onmouseover', () => { UiToolkitAPI.ShowTextTooltip('photo-viewer-open', '#pet_photo_viewer_folder'); });
        elOpenBtn.SetPanelEvent('onmouseout', () => { UiToolkitAPI.HideTextTooltip(); });
        elOpenBtn.SetPanelEvent('onactivate', () => { GameInterfaceAPI.OpenPetPhotoFolder(strPetKey); });
    }
    PhotoViewerContextMenu.Init = Init;
})(PhotoViewerContextMenu || (PhotoViewerContextMenu = {}));
