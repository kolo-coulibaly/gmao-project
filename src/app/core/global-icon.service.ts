import { inject, Injectable } from "@angular/core";
import { IconService } from "carbon-components-angular";
import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
import Apps20 from '@carbon/icons/es/apps/20';
import Building20 from '@carbon/icons/es/building/20';
import Logout20 from '@carbon/icons/es/logout/20';
import UserProfile20 from '@carbon/icons/es/user--profile/20';
import List20 from '@carbon/icons/es/list/20';
import SplitScreen20 from '@carbon/icons/es/split-screen/20';

@Injectable({providedIn:'root'})
export class GlobalIconService {
    constructor(protected iconSvc:IconService) {
        this.iconSvc.registerAll([
            Notification20, 
            UserAvatar20,
            UserProfile20,
            Building20,
            Apps20,
            List20,
            SplitScreen20,
            Logout20
        ])
    }
}