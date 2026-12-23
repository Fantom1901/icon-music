"""Схемы четырёх ресурсов-заявок."""

from datetime import datetime
from typing import Literal

from app.schemas.common import CamelModel, UploadedFile

SubmissionStatus = Literal["new", "in_progress", "done", "rejected"]
ReleaseType = Literal["Single", "EP", "Album", "Mixtape"]
ReleaseVersion = Literal["Original", "Live", "Cover", "Remix", "Instrumental"]
DistributionPlan = Literal["Базовая", "Расширенная", "Профессиональная"]


class SubmissionMeta(CamelModel):
    """Общие поля заявки, добавляемые сервером."""

    id: str
    status: SubmissionStatus
    submitted_at: datetime
    admin_note: str | None = None


# --- demos ---------------------------------------------------------------


class DemoCreate(CamelModel):
    name: str
    phone: str
    demos: list[UploadedFile] = []


class DemoUpdate(CamelModel):
    name: str | None = None
    phone: str | None = None
    demos: list[UploadedFile] | None = None
    status: SubmissionStatus | None = None
    admin_note: str | None = None


class DemoRead(SubmissionMeta):
    name: str
    phone: str
    demos: list[UploadedFile] = []


# --- requests ------------------------------------------------------------


class RequestCreate(CamelModel):
    name: str
    phone: str = ""
    email: str = ""
    message: str


class RequestUpdate(CamelModel):
    name: str | None = None
    phone: str | None = None
    email: str | None = None
    message: str | None = None
    status: SubmissionStatus | None = None
    admin_note: str | None = None


class RequestRead(SubmissionMeta):
    name: str
    phone: str = ""
    email: str = ""
    message: str


# --- label-applications --------------------------------------------------


class LabelApplicationCreate(CamelModel):
    artist_name: str
    location: str
    phone: str
    email: str
    about: str
    past_projects: str
    streaming_links: list[str] = []
    release_achievements: str
    release_schedule: str
    planned_music: str
    collaboration: str
    social_links: list[str] = []
    promo_visuals: list[UploadedFile] = []
    demos: list[UploadedFile] = []


class LabelApplicationUpdate(CamelModel):
    artist_name: str | None = None
    location: str | None = None
    phone: str | None = None
    email: str | None = None
    about: str | None = None
    past_projects: str | None = None
    streaming_links: list[str] | None = None
    release_achievements: str | None = None
    release_schedule: str | None = None
    planned_music: str | None = None
    collaboration: str | None = None
    social_links: list[str] | None = None
    promo_visuals: list[UploadedFile] | None = None
    demos: list[UploadedFile] | None = None
    status: SubmissionStatus | None = None
    admin_note: str | None = None


class LabelApplicationRead(SubmissionMeta):
    artist_name: str
    location: str
    phone: str
    email: str
    about: str
    past_projects: str
    streaming_links: list[str] = []
    release_achievements: str
    release_schedule: str
    planned_music: str
    collaboration: str
    social_links: list[str] = []
    promo_visuals: list[UploadedFile] = []
    demos: list[UploadedFile] = []


# --- distribution-submissions -------------------------------------------


class ReleaseForm(CamelModel):
    email: str
    phone: str
    artist_name: str
    release_title: str
    title_notes: str | None = None
    genre: str
    version: ReleaseVersion = "Original"
    distribution_type: DistributionPlan = "Базовая"
    release_type: ReleaseType = "Single"
    tracks: list[str] = []
    track_url: str = ""
    release_date: str = ""
    creation_date: str | None = None
    music_author: str = ""
    lyrics_author: str = ""
    tiktok_timestamp: str | None = None
    ringtone_timestamp: str | None = None
    has_explicit_lyrics: bool = False
    cover_file: UploadedFile | None = None
    doc_file: UploadedFile | None = None


class PitchingForm(CamelModel):
    artist_alias: str
    release_title: str
    genre: str
    about_artist: str
    streaming_stats: str | None = None


class DistributionSubmissionCreate(CamelModel):
    type: Literal["release", "pitching"]
    release: ReleaseForm | None = None
    pitching: PitchingForm | None = None


class DistributionSubmissionUpdate(CamelModel):
    type: Literal["release", "pitching"] | None = None
    release: ReleaseForm | None = None
    pitching: PitchingForm | None = None
    status: SubmissionStatus | None = None
    admin_note: str | None = None


class DistributionSubmissionRead(SubmissionMeta):
    type: Literal["release", "pitching"]
    release: ReleaseForm | None = None
    pitching: PitchingForm | None = None
